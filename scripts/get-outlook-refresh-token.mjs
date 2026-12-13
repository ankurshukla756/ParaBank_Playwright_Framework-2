
const clientId = process.env.OUTLOOK_CLIENT_ID;

if (!clientId) {
  throw new Error("OUTLOOK_CLIENT_ID is missing.");
}

const tenant = "common";
const scope = "https://graph.microsoft.com/Mail.Send offline_access";

const response = await fetch(
  `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/devicecode`,
  {
    method: "POST",
    headers: {
      "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams({
      client_id: clientId,
      scope
    })
  }
);

const device = await response.json();

if (!response.ok) {
  throw new Error(JSON.stringify(device));
}

console.log(device.message);

while (true) {
  await new Promise(resolve =>
    setTimeout(resolve, (device.interval || 5) * 1000)
  );

  const tokenResponse = await fetch(
    `https://login.microsoftonline.com/${tenant}/oauth2/v2.0/token`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/x-www-form-urlencoded"
      },
      body: new URLSearchParams({
        grant_type: "urn:ietf:params:oauth:grant-type:device_code",
        client_id: clientId,
        device_code: device.device_code
      })
    }
  );

  const token = await tokenResponse.json();

  if (tokenResponse.ok) {
    console.log("\nRefresh token generated successfully.");
    console.log(token.refresh_token);
    break;
  }

  if (token.error === "authorization_pending") continue;

  if (token.error === "slow_down") {
    await new Promise(resolve => setTimeout(resolve, 5000));
    continue;
  }

  throw new Error(JSON.stringify(token));
}
