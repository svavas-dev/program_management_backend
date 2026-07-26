const axios = require("axios");
const sequelize = require("../config/db");

const {
  Enterprise,
  Invitation,
  Program
} = require("../models");

const AllocationService = require("./allocation.service");
const InvitationService = require("./invitationservice");
const NotificationService = require("./notification.service");

/* =========================================================
   PROVISION ENTERPRISE
========================================================= */

const provisionEnterprise = async (requestId) => {

  const transaction = await sequelize.transaction();

  try {

    /* =========================================================
       STEP 1 : Fetch Billing Request
    ========================================================= */

  const response = await axios.get(
  `${process.env.BILLING_SERVICE_URL}/api/enterprise/requests/${requestId}`
);

    if (!response.data.success) {
      throw new Error(
        response.data.message || "Unable to fetch billing request."
      );
    }

    const billingRequest = response.data.data;

    if (!billingRequest) {
      throw new Error("Billing request not found.");
    }

/* =========================================================
   STEP 2 : Validate Provisioning Eligibility
========================================================= */

if (!billingRequest.invoice) {
  throw new Error("Invoice not found.");
}

if (!billingRequest.invoice.payment) {
  throw new Error("Payment record not found.");
}

if (billingRequest.invoice.payment.status !== "VERIFIED") {
  throw new Error("Payment has not been verified.");
}

    /* =========================================================
       STEP 3 : Prevent Duplicate Provisioning
    ========================================================= */

    const existingEnterprise = await Enterprise.findOne({

      where: {
        billingRequestId: requestId
      },

      transaction

    });

    if (existingEnterprise) {
      throw new Error("Enterprise has already been provisioned.");
    }

    /* =========================================================
       STEP 4 : Create Enterprise
    ========================================================= */

    const enterprise = await Enterprise.create({

      billingRequestId: billingRequest.id,

      enterpriseName: billingRequest.organizationName,

      organizationType: billingRequest.organizationType,

      registrationNumber: billingRequest.registrationNumber,

      gstNumber: billingRequest.gstNumber,

      moderatorName: billingRequest.moderatorName,

      moderatorEmail: billingRequest.moderatorEmail,

      contractDuration: billingRequest.contractDuration,

      billingCycle: billingRequest.billingCycle,

      status: "ACTIVE"

    }, {
      transaction
    });


/* =========================================================
   STEP 5 : Create Programs
========================================================= */

console.log(
  "Billing Accounts:",
  JSON.stringify(billingRequest.accounts, null, 2)
);


    const programs =
      await AllocationService.allocatePrograms(

        enterprise.id,

        billingRequest.accounts,

        transaction

      );

    /* =========================================================
       STEP 6 : Create Invitations
    ========================================================= */

await InvitationService.provisionEnterpriseInvitations(

  enterprise,

  programs,

  billingRequest,

  transaction

);

    /* =========================================================
       STEP 7 : Commit Database Changes
    ========================================================= */

    await transaction.commit();

    /* =========================================================
       STEP 8 : Load Invitations With Associations
    ========================================================= */

    const invitations = await Invitation.findAll({

      where: {

        enterpriseId: enterprise.id

      },

      include: [

        {
          model: Enterprise,
          as: "enterprise"
        },

        {
          model: Program,
          as: "program"
        }

      ]

    });

    /* =========================================================
       STEP 9 : Send Invitation Emails
    ========================================================= */

    await NotificationService.sendBulkInvitationEmails(
      invitations
    );

    return {

      success: true,

      message: "Enterprise provisioned successfully.",

      enterprise,

      programs,

      invitations

    };

  } catch (error) {

    await transaction.rollback();

    throw error;

  }

};

module.exports = {

  provisionEnterprise

};