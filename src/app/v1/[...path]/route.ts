import type { NextRequest } from "next/server";
import { fakeBank } from "@/server/fake-bank";

/**
 * Everything below /v1. Today the fake bank answers. The real backend will be
 * called from here too, so login tokens never reach the browser.
 *
 * The fake bank never runs in production by accident: it needs FAKE_BANK=on
 * there. During development it is always on.
 */
async function handle(
  request: NextRequest,
  { params }: RouteContext<"/v1/[...path]">,
) {
  const on =
    process.env.NODE_ENV === "development" || process.env.FAKE_BANK === "on";
  if (!on)
    return Response.json({ code: "BANK_NOT_CONNECTED" }, { status: 503 });
  const { path } = await params;
  return fakeBank(request, `/${path.join("/")}`);
}

export { handle as GET, handle as POST };
