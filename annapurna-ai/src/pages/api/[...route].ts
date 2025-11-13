import type { NextApiRequest, NextApiResponse } from "next";
import { expressHandler } from "@/server/expressApp";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  if (req.url?.startsWith("/api")) {
    req.url = req.url.replace(/^\/api/, "") || "/";
  }
  return expressHandler(req, res);
};

export default handler;

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};
