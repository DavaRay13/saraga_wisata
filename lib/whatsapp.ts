export interface TicketData {
  serviceType?: "reguler" | "carter_drop" | "carter_driver" | "paket_kilat";
  origin: string;
  destination: string;
  date: string;
  returnDate?: string;
  passengers: number;
  scheduleId?: string;
  operator?: string;
  vehicle?: string;
  depTime?: string;
  arrTime?: string;
  seats?: string[];
  name?: string;
  phone?: string;
  pickupAddr?: string;
  pickupPatokan?: string;
  dropoffAddr?: string;
  dropoffPatokan?: string;
  durationDays?: number;
  packageType?: string;
}

export function formatDateIndonesian(dateStr: string): string {
  if (!dateStr) return "Sesuai Konfirmasi";
  try {
    const d = new Date(dateStr);
    if (isNaN(d.getTime())) return dateStr;
    return d.toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
  } catch {
    return dateStr;
  }
}

export function formatTicketToWhatsAppMessage(data: TicketData): string {
  const formattedDate = formatDateIndonesian(data.date);
  const operatorName = data.operator || "Saraga Executive Class";
  const vehicleName = data.vehicle || "Toyota Hiace Premio";
  const type = data.serviceType || "reguler";

  let headerTitle = "🎫 *TIKET RESERVASI TRAVEL REGULER - SARAGA WISATA*";
  if (type === "carter_drop") {
    headerTitle = "🚖 *TIKET CARTER DROP PRIVAT - SARAGA WISATA*";
  } else if (type === "carter_driver") {
    headerTitle = "🚘 *TIKET CARTER MOBIL + DRIVER - SARAGA WISATA*";
  } else if (type === "paket_kilat") {
    headerTitle = "📦 *FORM RESI KIRIM PAKET KILAT - SARAGA WISATA*";
  }

  let msg = `=================================\n`;
  msg += `${headerTitle}\n`;
  msg += `=================================\n\n`;

  if (data.name) {
    msg += `👤 *DATA PEMESAN*\n`;
    msg += `• Nama Pemesan : *${data.name}*\n`;
    if (data.phone) msg += `• No. WhatsApp : *${data.phone}*\n`;
    msg += `\n`;
  }

  msg += `📍 *DETAIL PERJALANAN / RUTE*\n`;
  msg += `• Kota Asal : *${data.origin}*\n`;
  msg += `• Kota Tujuan : *${data.destination}*\n`;
  msg += `• Tanggal Keberangkatan : *${formattedDate}*\n`;

  if (type === "carter_driver") {
    msg += `• Durasi Sewa : *${data.durationDays || 1} Hari*\n`;
    msg += `• Pilihan Armada : *${vehicleName}*\n`;
    msg += `• Fasilitas : Mobil + Pengemudi + BBM (All-In)\n\n`;
  } else if (type === "carter_drop") {
    msg += `• Jenis Layanan : *Carter Drop Privat 1-Arah (Door-to-Door)*\n`;
    msg += `• Pilihan Armada : *${vehicleName}*\n`;
    msg += `• Jam Penjemputan : *${data.depTime || "Fleksibel Sesuai Permintaan"}*\n\n`;
  } else if (type === "paket_kilat") {
    msg += `• Jenis Paket : *${data.packageType || "Dokumen / Barang Kilat"}*\n`;
    msg += `• Estimasi Sampai : *Same-Day (1 Hari Sampai)*\n\n`;
  } else {
    // Reguler
    const departure = data.depTime ? `${data.depTime} WIB` : "Fleksibel / Sesuai Jadwal";
    const seatInfo = data.seats && data.seats.length > 0 ? data.seats.join(", ") : `${data.passengers} Orang`;
    msg += `• Jam Keberangkatan : *${departure}*\n`;
    msg += `• Armada & Kelas : *${operatorName} (${vehicleName})*\n`;
    msg += `• Jumlah Penumpang : *${data.passengers} Orang*\n`;
    if (data.seats && data.seats.length > 0) {
      msg += `• Nomor Kursi : *${seatInfo}*\n`;
    }
    msg += `\n`;
  }

  if (data.pickupAddr || data.dropoffAddr) {
    msg += `🏠 *LOKASI PENJEMPUTAN & PENGANTARAN*\n`;
    if (data.pickupAddr) {
      msg += `• Alamat Jemput : ${data.pickupAddr}${data.pickupPatokan ? ` (Patokan: ${data.pickupPatokan})` : ""}\n`;
    }
    if (data.dropoffAddr) {
      msg += `• Alamat Antar : ${data.dropoffAddr}${data.dropoffPatokan ? ` (Patokan: ${data.dropoffPatokan})` : ""}\n`;
    }
    msg += `\n`;
  }

  msg += `💳 *STATUS VERIFIKASI*\n`;
  msg += `• Status Reservasi : ⏳ *MENUNGGU KONFIRMASI ADMIN*\n`;
  msg += `=================================\n\n`;
  msg += `Halo Admin Saraga Wisata, mohon diproses reservasi tiket saya di atas. Terima kasih! 🙏`;

  return msg;
}

export function getWhatsAppShareUrl(phoneNumber: string = "6285126342343", message: string): string {
  const cleanPhone = phoneNumber.replace(/[^0-9]/g, "");
  const encodedMsg = encodeURIComponent(message);
  return `https://wa.me/${cleanPhone}?text=${encodedMsg}`;
}
