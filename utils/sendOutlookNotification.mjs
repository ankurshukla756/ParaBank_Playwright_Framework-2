
const {
  OUTLOOK_CLIENT_ID,
  OUTLOOK_REFRESH_TOKEN,
  MAIL_TO,
  GITHUB_REPOSITORY,
  GITHUB_RUN_ID,
  GITHUB_REF_NAME
} = process.env;

if (!OUTLOOK_CLIENT_ID || !OUTLOOK_REFRESH_TOKEN || !MAIL_TO) {
  throw new Error("Missing Outlook notification environment variables.");
}

// Step 1: Get a fresh Microsoft access token
const tokenResponse = await fetch(
  "https://login.microsoftonline.com/common/oauth2/v2.0/token",
  {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      client_id: OUTLOOK_CLIENT_ID,
      grant_type: "refresh_token",
      refresh_token: OUTLOOK_REFRESH_TOKEN,
      scope: "https://graph.microsoft.com/Mail.Send offline_access"
    })
  }
);

const tokenData = await tokenResponse.json();

if (!tokenResponse.ok) {
  throw new Error(
    `Outlook token refresh failed: ${JSON.stringify(tokenData)}`
  );
}

// Step 2: Prepare email content
const reportUrl =
  `https://github.com/${GITHUB_REPOSITORY}/actions/runs/${GITHUB_RUN_ID}`;

const email = {
  message: {
    subject: "SUCCESS - ParaBank Playwright Tests",
    body: {
      contentType: "Text",
      content: `Hello,

Your ParaBank Playwright automation execution was successful!

All Playwright tests passed.

Repository: ${GITHUB_REPOSITORY}
Branch: ${GITHUB_REF_NAME}

View your test execution and download the HTML report:

${reportUrl}

Regards,
GitHub Actions`
    },
    toRecipients: [
      {
        emailAddress: {
          address: MAIL_TO
        }
      }
    ]
  },
  saveToSentItems: true
};

// Step 3: Send email using Microsoft Graph
const mailResponse = await fetch(
  "https://graph.microsoft.com/v1.0/me/sendMail",
  {
    method: "POST",
    headers: {
      Authorization: `Bearer ${tokenData.access_token}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify(email)
  }
);

if (!mailResponse.ok) {
  const error = await mailResponse.text();
  throw new Error(`Outlook email failed: ${error}`);
}

console.log("SUCCESS: Outlook notification sent successfully!");
