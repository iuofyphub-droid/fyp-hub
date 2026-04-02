import { NextRequest, NextResponse } from "next/server";
import { IncomingForm } from "formidable";
import fs from "fs";
import path from "path";

// disable bodyParser to use formidable
export const config = {
  api: {
    bodyParser: false,
  },
};

export default async function handler(req: NextRequest) {
  return new Promise((resolve, reject) => {
    const form = new IncomingForm({ multiples: false, uploadDir: path.join(process.cwd(), "public", "uploads"), keepExtensions: true });
    form.parse(req as any, (err, fields, files) => {
      if (err) return reject(err);
      const file = files.file as any;
      // construct a public URL
      const fileUrl = `/uploads/${path.basename(file.path)}`;
      resolve(NextResponse.json({ fileUrl }));
    });
  });
}
