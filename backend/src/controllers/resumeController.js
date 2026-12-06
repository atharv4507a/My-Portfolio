import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import PDFDocument from 'pdfkit';
import Profile from '../models/Profile.js';
import Skill from '../models/Skill.js';
import Experience from '../models/Experience.js';
import Project from '../models/Project.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const UPLOADS_DIR = path.resolve(__dirname, '../../uploads');

const findUploadedPdf = (resumePdfUrl) => {
  if (resumePdfUrl && resumePdfUrl.startsWith('/uploads/')) {
    const filePath = path.join(UPLOADS_DIR, decodeURIComponent(path.basename(resumePdfUrl)));
    if (fs.existsSync(filePath)) return filePath;
  }
  if (fs.existsSync(UPLOADS_DIR)) {
    const pdfFile = fs.readdirSync(UPLOADS_DIR).find((f) => f.toLowerCase().endsWith('.pdf'));
    if (pdfFile) return path.join(UPLOADS_DIR, pdfFile);
  }
  return '';
};

export const downloadResume = async (_req, res, next) => {
  try {
    const profile = await Profile.findOne().lean();

    const uploadedPdf = findUploadedPdf(profile?.resumePdfUrl);
    if (uploadedPdf) {
      res.setHeader('Content-Type', 'application/pdf');
      res.setHeader('Content-Disposition', 'attachment; filename="Atharv_Manik_Pawar_Resume.pdf"');
      return fs.createReadStream(uploadedPdf).pipe(res);
    }

    const [skills, experiences, projects] = await Promise.all([
      Skill.find().sort({ order: 1, name: 1 }).lean(),
      Experience.find().sort({ order: 1 }).lean(),
      Project.find().sort({ order: 1 }).lean(),
    ]);

    const doc = new PDFDocument({ margin: 48, size: 'A4' });
    res.setHeader('Content-Type', 'application/pdf');
    res.setHeader('Content-Disposition', 'attachment; filename="Atharv_Manik_Pawar_Resume.pdf"');
    doc.pipe(res);

    doc.fontSize(22).fillColor('#111827').text(profile?.name || 'Atharv Manik Pawar');
    doc.fontSize(12).fillColor('#4F46E5').text(profile?.role || 'Full Stack Developer');
    doc.moveDown(0.3);
    doc
      .fontSize(9.5)
      .fillColor('#4B5563')
      .text(
        `${profile?.email || ''}  |  ${profile?.phone || ''}  |  ${profile?.location || ''}`
      );
    doc.text(`GitHub: ${profile?.github || ''}  |  LinkedIn: ${profile?.linkedin || ''}`);
    doc.moveDown(0.8);

    const drawSectionTitle = (title) => {
      doc.fontSize(12).fillColor('#1E1B4B').text(title.toUpperCase());
      doc
        .moveTo(48, doc.y + 2)
        .lineTo(547, doc.y + 2)
        .lineWidth(1)
        .strokeColor('#6366F1')
        .stroke();
      doc.moveDown(0.5);
    };

    if (profile?.about) {
      drawSectionTitle('Professional Summary');
      doc.fontSize(10).fillColor('#1F2937').text(profile.about, { align: 'left', lineGap: 2 });
      doc.moveDown(0.8);
    }

    if (experiences.length > 0) {
      drawSectionTitle('Work Experience');
      for (const exp of experiences) {
        doc.fontSize(11).fillColor('#111827').text(`${exp.role} — ${exp.company}${exp.location ? `, ${exp.location}` : ''}`);
        doc.fontSize(9.5).fillColor('#6366F1').text(exp.duration);
        if (exp.highlights?.length) {
          doc.moveDown(0.2);
          for (const item of exp.highlights) {
            doc.fontSize(9.5).fillColor('#374151').text(`• ${item}`, { indent: 12 });
          }
        }
        doc.moveDown(0.5);
      }
      doc.moveDown(0.3);
    }

    if (skills.length > 0) {
      drawSectionTitle('Technical Skills');
      const grouped = skills.reduce((acc, s) => {
        acc[s.category] = acc[s.category] || [];
        acc[s.category].push(s.name);
        return acc;
      }, {});
      for (const [cat, items] of Object.entries(grouped)) {
        doc.fontSize(10).fillColor('#111827').text(`${cat}: `, { continued: true });
        doc.fillColor('#374151').text(items.join(', '));
      }
      doc.moveDown(0.8);
    }

    if (projects.length > 0) {
      drawSectionTitle('Featured Projects');
      for (const proj of projects) {
        doc.fontSize(10.5).fillColor('#111827').text(proj.title);
        if (proj.summary) {
          doc.fontSize(9.5).fillColor('#374151').text(proj.summary);
        }
        if (proj.technologies?.length) {
          doc.fontSize(9).fillColor('#4F46E5').text(`Tech: ${proj.technologies.join(', ')}`);
        }
        doc.moveDown(0.35);
      }
      doc.moveDown(0.4);
    }

    if (profile?.education?.length) {
      drawSectionTitle('Education');
      for (const edu of profile.education) {
        doc.fontSize(10.5).fillColor('#111827').text(`${edu.degree} (${edu.duration})`);
        doc.fontSize(9.5).fillColor('#374151').text(edu.institution);
        doc.moveDown(0.35);
      }
      doc.moveDown(0.4);
    }

    if (profile?.certificates?.length) {
      drawSectionTitle('Certificates');
      for (const cert of profile.certificates) {
        doc.fontSize(9.5).fillColor('#1F2937').text(`• ${cert.title} — ${cert.issuer}`);
      }
    }

    doc.end();
  } catch (error) {
    next(error);
  }
};
