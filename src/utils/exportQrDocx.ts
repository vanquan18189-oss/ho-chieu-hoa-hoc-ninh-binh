import {
  AlignmentType,
  BorderStyle,
  Document,
  ExternalHyperlink,
  ImageRun,
  Packer,
  Paragraph,
  ShadingType,
  Table,
  TableCell,
  TableRow,
  TextRun,
  VerticalAlign,
  WidthType,
} from 'docx';
import { saveAs } from 'file-saver';
import QRCode from 'qrcode';
import { CLUSTERS, STATIONS } from '../data/stations';

function dataUrlToUint8Array(dataUrl: string): Uint8Array {
  const base64 = dataUrl.split(',')[1] ?? '';
  const binaryString = window.atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i += 1) {
    bytes[i] = binaryString.charCodeAt(i);
  }
  return bytes;
}

export async function exportAllStationsQrDocx(): Promise<void> {
  const baseUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}`
      : 'https://ho-chieu-hoa-hoc-ninh-binh.vercel.app/';

  const cellBorders = {
    top: { style: BorderStyle.SINGLE, size: 4, color: 'E3DAC3' },
    bottom: { style: BorderStyle.SINGLE, size: 4, color: 'E3DAC3' },
    left: { style: BorderStyle.SINGLE, size: 4, color: 'E3DAC3' },
    right: { style: BorderStyle.SINGLE, size: 4, color: 'E3DAC3' },
  };

  const cellMargins = {
    top: 120,
    bottom: 120,
    left: 120,
    right: 120,
  };

  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      { label: 'STT', width: 8 },
      { label: 'Tên trạm & Cụm', width: 25 },
      { label: 'Địa danh', width: 22 },
      { label: 'Đường dẫn trực tiếp', width: 24 },
      { label: 'Mã QR của trạm', width: 21 },
    ].map(
      (col) =>
        new TableCell({
          width: { size: col.width, type: WidthType.PERCENTAGE },
          shading: { fill: '0B3D3A', type: ShadingType.CLEAR, color: 'auto' },
          verticalAlign: VerticalAlign.CENTER,
          margins: cellMargins,
          borders: cellBorders,
          children: [
            new Paragraph({
              alignment: AlignmentType.CENTER,
              children: [
                new TextRun({
                  text: col.label,
                  bold: true,
                  size: 20,
                  color: 'FBF8F1',
                  font: 'Segoe UI',
                }),
              ],
            }),
          ],
        })
    ),
  });

  const stationRows = await Promise.all(
    STATIONS.map(async (station, index) => {
      const stationUrl = `${baseUrl}#/tram/${station.code}`;
      const cluster = CLUSTERS.find((c) => c.id === station.clusterId);
      const qrDataUrl = await QRCode.toDataURL(stationUrl, {
        width: 320,
        margin: 2,
        errorCorrectionLevel: 'M',
        color: {
          dark: '#0B3D3A',
          light: '#FFFFFF',
        },
      });
      const qrBytes = dataUrlToUint8Array(qrDataUrl);
      const rowFill = index % 2 === 0 ? 'FBF8F1' : 'FFFFFF';

      return new TableRow({
        cantSplit: true,
        children: [
          // Col 1: STT
          new TableCell({
            width: { size: 8, type: WidthType.PERCENTAGE },
            shading: { fill: rowFill, type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: station.code,
                    bold: true,
                    size: 22,
                    color: '0B3D3A',
                    font: 'Segoe UI',
                  }),
                ],
              }),
            ],
          }),

          // Col 2: Tên trạm & Cụm
          new TableCell({
            width: { size: 25, type: WidthType.PERCENTAGE },
            shading: { fill: rowFill, type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: cluster ? `${cluster.roman} · ${cluster.name}` : '',
                    bold: true,
                    size: 17,
                    color: '8A6414',
                    font: 'Segoe UI',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: `Trạm ${station.code}: ${station.title}`,
                    bold: true,
                    size: 20,
                    color: '0B3D3A',
                    font: 'Segoe UI',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: `Chủ đề: ${station.subtitle}`,
                    italics: true,
                    size: 17,
                    color: '137A6F',
                    font: 'Segoe UI',
                  }),
                ],
              }),
            ],
          }),

          // Col 3: Địa danh
          new TableCell({
            width: { size: 22, type: WidthType.PERCENTAGE },
            shading: { fill: rowFill, type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: station.address,
                    size: 18,
                    color: '17262B',
                    font: 'Segoe UI',
                  }),
                ],
              }),
            ],
          }),

          // Col 4: Đường dẫn trực tiếp
          new TableCell({
            width: { size: 24, type: WidthType.PERCENTAGE },
            shading: { fill: rowFill, type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                children: [
                  new ExternalHyperlink({
                    link: stationUrl,
                    children: [
                      new TextRun({
                        text: stationUrl,
                        size: 17,
                        color: '137A6F',
                        underline: {},
                        font: 'Consolas',
                      }),
                    ],
                  }),
                ],
              }),
            ],
          }),

          // Col 5: Mã QR của trạm (~110x110px)
          new TableCell({
            width: { size: 21, type: WidthType.PERCENTAGE },
            shading: { fill: 'FFFFFF', type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new ImageRun({
                    data: qrBytes,
                    transformation: {
                      width: 110,
                      height: 110,
                    },
                    type: 'png',
                  }),
                ],
              }),
            ],
          }),
        ],
      });
    })
  );

  const doc = new Document({
    sections: [
      {
        properties: {
          page: {
            margin: {
              top: 720,
              right: 720,
              bottom: 720,
              left: 720,
            },
          },
        },
        children: [
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 100 },
            children: [
              new TextRun({
                text: 'PHIẾU DANH MỤC TRẠM TRẢI NGHIỆM KÈM MÃ QR – HỘ CHIẾU DU LỊCH HÓA HỌC TỈNH NINH BÌNH',
                bold: true,
                size: 26,
                color: '0B3D3A',
                font: 'Segoe UI',
              }),
            ],
          }),
          new Paragraph({
            alignment: AlignmentType.CENTER,
            spacing: { after: 220 },
            children: [
              new TextRun({
                text: 'Tổng hợp 12 trạm thuộc 3 cụm chuyên đề · Quét mã QR bằng điện thoại để mở trực tiếp nội dung khám phá từng trạm',
                size: 19,
                color: '8A6414',
                font: 'Segoe UI',
              }),
            ],
          }),
          new Table({
            width: { size: 100, type: WidthType.PERCENTAGE },
            rows: [headerRow, ...stationRows],
          }),
        ],
      },
    ],
  });

  const blob = await Packer.toBlob(doc);
  saveAs(blob, 'Phieu-ma-QR-12-tram-Ninh-Binh.docx');
}
