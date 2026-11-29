function authNotConfigured() {
  return Response.json(
    {
      success: false,
      message: "Authentication API is not configured yet.",
      data: null,
    },
    { status: 501 },
  );
}

export async function GET() {
  return authNotConfigured();
}

export async function POST() {
  return authNotConfigured();
}
