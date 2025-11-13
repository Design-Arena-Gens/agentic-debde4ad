import type { NextApiRequest, NextApiResponse } from "next";
import { expressHandler } from "@/server/expressApp";

const handler = async (req: NextApiRequest, res: NextApiResponse) => {
  return expressHandler(req, res);
};

export default handler;

export const config = {
  api: {
    bodyParser: false,
    externalResolver: true,
  },
};
