const axios = require("axios");
const sequelize = require("../config/db");

const { Enterprise } = require("../models");
const AllocationService = require("./allocation.service");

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
      `${process.env.BILLING_SERVICE_URL}/internal/requests/${requestId}`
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

    if (billingRequest.status !== "APPROVED") {
      throw new Error("Enterprise request is not approved.");
    }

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
        billingRequestId: requestId,
      },
      transaction,
    });

    if (existingEnterprise) {
      throw new Error("Enterprise has already been provisioned.");
    }

    /* =========================================================
       STEP 4 : Create Enterprise
    ========================================================= */

    const enterprise = await Enterprise.create(
      {
        billingRequestId: billingRequest.id,

        enterpriseName: billingRequest.organizationName,
        organizationType: billingRequest.organizationType,

        registrationNumber: billingRequest.registrationNumber,
        gstNumber: billingRequest.gstNumber,

        moderatorName: billingRequest.moderatorName,
        moderatorEmail: billingRequest.moderatorEmail,

        contractDuration: billingRequest.contractDuration,
        billingCycle: billingRequest.billingCycle,

        status: "ACTIVE",
      },
      { transaction }
    );

    /* =========================================================
       STEP 5 : Create Programs
    ========================================================= */

    const programs = await AllocationService.allocatePrograms(
      enterprise.id,
      billingRequest.accounts,
      transaction
    );

    /* =========================================================
       STEP 6 : Future Provisioning
    ========================================================= */

    // await InvitationService.createModeratorInvitation(
    //     enterprise,
    //     billingRequest,
    //     transaction
    // );

    // await InvitationService.createCoordinatorInvitations(
    //     enterprise,
    //     programs,
    //     billingRequest.accounts,
    //     transaction
    // );

    // await NotificationService.sendProvisioningEmails(...);

    await transaction.commit();

    return {
      success: true,
      message: "Enterprise provisioned successfully.",
      enterprise,
      programs,
    };

  } catch (error) {
    await transaction.rollback();
    throw error;
  }
};

module.exports = {
  provisionEnterprise,
};