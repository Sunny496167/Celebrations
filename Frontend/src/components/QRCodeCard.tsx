import { Download } from 'lucide-react';
import QRCode from 'qrcode';
import { useEffect, useState } from 'react';

interface QRCodeCardProps {
  url: string;
  filename?: string;
  size?: number;
  showDownloadButton?: boolean;
}

export function QRCodeCard({
  url,
  filename = 'celebration-qr.png',
  size = 180,
  showDownloadButton = true,
}: QRCodeCardProps) {
  const [dataUrl, setDataUrl] = useState<string>('');

  useEffect(() => {
    let active = true;
    QRCode.toDataURL(url, {
      width: 512,
      margin: 2,
      color: {
        dark: '#100B24',
        light: '#FFFFFF',
      },
    })
      .then((res) => {
        if (active) setDataUrl(res);
      })
      .catch(() => {
        if (active) setDataUrl('');
      });
    return () => {
      active = false;
    };
  }, [url]);

  const handleDownload = () => {
    if (!dataUrl) return;
    const link = document.createElement('a');
    link.href = dataUrl;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div
        className="overflow-hidden rounded-2xl border border-white/20 bg-white p-2.5 shadow-xl"
        style={{ width: size, height: size }}
      >
        {dataUrl ? (
          <img src={dataUrl} alt={`QR code for ${url}`} className="h-full w-full object-contain" />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-xs text-slate-500">Generating QR...</div>
        )}
      </div>

      {showDownloadButton && (
        <button
          type="button"
          onClick={handleDownload}
          disabled={!dataUrl}
          className="inline-flex items-center gap-1.5 rounded-xl border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-white transition hover:bg-white/20 disabled:opacity-50"
        >
          <Download className="h-3.5 w-3.5" /> Download QR (PNG)
        </button>
      )}
    </div>
  );
}
