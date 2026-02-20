import fs from "fs";
import csv from "csv-parser";
import * as XLSX from "xlsx";
import type { Context } from "koa";

declare const strapi: any;

function parseExcel(path: string) {
  const wb = XLSX.readFile(path);
  const sheet = wb.Sheets[wb.SheetNames[0]];
  return XLSX.utils.sheet_to_json(sheet);
}

export default {
  async upload(ctx: Context) {
    const file = (ctx.request as any).files?.file;
    if (!file) return ctx.badRequest("No file");

    let rows: any[] = [];

    if (file.mimetype === "text/csv") {
      await new Promise<void>((resolve, reject) => {
        fs.createReadStream(file.filepath)
          .pipe(csv())
          .on("data", (d) => rows.push(d))
          .on("end", resolve)
          .on("error", reject);
      });
    } else {
      rows = parseExcel(file.filepath);
    }

    ctx.send({ preview: rows.slice(0, 20) });
  },

  async import(ctx: Context) {
    const { rows, uid } = ctx.request.body;

    for (const r of rows) {
      await strapi.entityService.create(uid, { data: r });
    }

    ctx.send({ imported: rows.length });
  },
};
