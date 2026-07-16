import type { Request, Response } from 'express';
import { importService } from '../services/import.service';
import { importSchema } from '../schemas/import.schema';
import { exportService } from '../services/export.service';

export async function confirmImport(req: Request, res: Response) {
  console.log("confirmImport called");
  try {
    const parseResult = importSchema.safeParse(req.body);

    if (!parseResult.success) {
      return res.status(400).json({
        success: false,
        message: 'Invalid import payload',
        errors: parseResult.error.format(),
      });
    }

    const response = await importService(parseResult.data);

    return res.status(200).json(response);
  } catch (error: any) {
    console.error("Error in confirmImport:", error);
    return res.status(500).json({
      success: false,
      error: error.message || 'Internal server error',
    });
  }
}

export async function exportCsv(req: Request, res: Response) {
  console.log("exportCsv called");
  try {
    const csvContent = exportService.exportToCsv();
    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', 'attachment; filename=crm_records.csv');
    return res.status(200).send(csvContent);
  } catch (error: any) {
    console.error("Error exporting CSV:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
}

export async function exportJson(req: Request, res: Response) {
  console.log("exportJson called");
  try {
    const jsonContent = exportService.exportToJson();
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Content-Disposition', 'attachment; filename=crm_records.json');
    return res.status(200).send(jsonContent);
  } catch (error: any) {
    console.error("Error exporting JSON:", error);
    return res.status(500).json({ success: false, error: error.message });
  }
}
