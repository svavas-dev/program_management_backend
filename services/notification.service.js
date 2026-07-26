const nodemailer = require("nodemailer");

/* =========================================================
   MAIL TRANSPORT
========================================================= */

const transporter = nodemailer.createTransport({

  service: "gmail",

  auth: {

    user: process.env.EMAIL,

    pass: process.env.EMAIL_PASS

  }

});

transporter.verify((error) => {

  if (error) {

    console.error("Email transporter configuration failed:", error.message);

  } else {

    console.log("Email transporter is ready.");

  }

});

/* =========================================================
   BUILD INVITATION URL
========================================================= */
const buildInvitationUrl = (token) => {
  return `${process.env.FRONTEND_URL}/invite?token=${token}`;
};

/* =========================================================
   SEND SINGLE INVITATION EMAIL
========================================================= */

const sendInvitationEmail = async (invitation) => {

  const invitationUrl = buildInvitationUrl(invitation.token);

  const html = `
    <h2>Welcome to ${invitation.enterprise.name}</h2>

    <p>Hello <strong>${invitation.name}</strong>,</p>

    <p>
      You have been invited to join
      <strong>${invitation.enterprise.name}</strong>.
    </p>

    <p>
      <strong>Role:</strong> ${invitation.role}
    </p>

    ${
      invitation.program
        ? `<p><strong>Program:</strong> ${invitation.program.name}</p>`
        : ""
    }

    <p>
      Click the button below to activate your account.
    </p>

    <p>
      <a
        href="${invitationUrl}"
        style="
          display:inline-block;
          padding:12px 20px;
          background:#2563eb;
          color:#ffffff;
          text-decoration:none;
          border-radius:6px;
        "
      >
        Accept Invitation
      </a>
    </p>

    <p>
      Or copy this link into your browser:
    </p>

    <p>
      ${invitationUrl}
    </p>

    <p>
      This invitation expires on
      <strong>${new Date(invitation.expiresAt).toLocaleString()}</strong>.
    </p>

    <br>

    <p>Regards,</p>

    <p><strong>Sthitih Team</strong></p>
  `;

  return transporter.sendMail({

    from: process.env.EMAIL,

    to: invitation.email,

    subject: `Invitation to join ${invitation.enterprise.name}`,

    html

  });

};

/* =========================================================
   SEND BULK INVITATION EMAILS
========================================================= */

const sendBulkInvitationEmails = async (invitations = []) => {

  if (!invitations.length) {

    return [];

  }

  const results = await Promise.allSettled(

    invitations.map((invitation) =>
      sendInvitationEmail(invitation)
    )

  );

  results.forEach((result, index) => {

    if (result.status === "rejected") {

      console.error(

        `Failed to send invitation to ${invitations[index].email}:`,

        result.reason.message

      );

    }

  });

  return results;

};

module.exports = {

  buildInvitationUrl,

  sendInvitationEmail,

  sendBulkInvitationEmails

};