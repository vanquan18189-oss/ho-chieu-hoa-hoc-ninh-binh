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
    left: 140,
    right: 140,
  };

  const headerRow = new TableRow({
    tableHeader: true,
    children: [
      { label: 'Mã trạm', width: 12 },
      { label: 'Cụm chuyên đề', width: 18 },
      { label: 'Tên trạm & Địa danh', width: 28 },
      { label: 'Mã QR quét', width: 18 },
      { label: 'Đường dẫn liên kết', width: 24 },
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
        width: 300,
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
          // Col 1: Mã trạm
          new TableCell({
            width: { size: 12, type: WidthType.PERCENTAGE },
            shading: { fill: rowFill, type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                alignment: AlignmentType.CENTER,
                children: [
                  new TextRun({
                    text: `QR ${station.code}`,
                    bold: true,
                    size: 22,
                    color: '0B3D3A',
                    font: 'Segoe UI',
                  }),
                ],
              }),
            ],
          }),

          // Col 2: Cụm chuyên đề
          new TableCell({
            width: { size: 18, type: WidthType.PERCENTAGE },
            shading: { fill: rowFill, type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: cluster ? `${cluster.roman}` : '',
                    bold: true,
                    size: 19,
                    color: '8A6414',
                    font: 'Segoe UI',
                  }),
                ],
              }),
              new Paragraph({
                spacing: { before: 40 },
                children: [
                  new TextRun({
                    text: cluster ? cluster.name : '',
                    size: 18,
                    color: '4A5B60',
                    font: 'Segoe UI',
                  }),
                ],
              }),
            ],
          }),

          // Col 3: Tên trạm & Địa danh
          new TableCell({
            width: { size: 28, type: WidthType.PERCENTAGE },
            shading: { fill: rowFill, type: ShadingType.CLEAR, color: 'auto' },
            verticalAlign: VerticalAlign.CENTER,
            margins: cellMargins,
            borders: cellBorders,
            children: [
              new Paragraph({
                children: [
                  new TextRun({
                    text: station.title,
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
                    text: station.address,
                    size: 18,
                    color: '4A5B60',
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

          // Col 4: Mã QR quét
          new TableCell({
            width: { size: 18, type: WidthType.PERCENTAGE },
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
                      width: 92,
                      height: 92,
                    },
                    type: 'png',
                  }),
                ],
              }),
            ],
          }),

          // Col 5: Đường dẫn liên kết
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
            spacing: { after: 80 },
            children: [
              new TextRun({
                text: 'HỘ CHIẾU DU LỊCH HÓA HỌC TỈNH NINH BÌNH',
                bold: true,
                size: 30,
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
                text: 'Phiếu mã QR 12 trạm khám phá (3 cụm chuyên đề · Khám phá di sản – Giải mã hóa học)',
                size: 20,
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
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = 'Phieu-ma-QR-12-tram-Ninh-Binh.docx';
  document.body.appendChild(anchor);
  anchor.click();
  document.body.removeChild(anchor);
  URL.revokeObjectURL(url);
}
