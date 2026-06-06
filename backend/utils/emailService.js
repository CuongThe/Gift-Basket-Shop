require("dotenv").config();
const nodemailer = require("nodemailer");

let transporter = null;

function getTransporter() {
  if (!transporter) {
    if (!process.env.MAIL || !process.env.EMAIL_PASS) {
      throw new Error(
        `Thiếu cấu hình tài khoản gửi mail trong biến môi trường (MAIL: ${
          process.env.MAIL ? "đã có" : "chưa có"
        }, EMAIL_PASS: ${process.env.EMAIL_PASS ? "đã có" : "chưa có"})`,
      );
    }
    transporter = nodemailer.createTransport({
      service: "gmail",
      auth: {
        user: process.env.MAIL,
        pass: process.env.EMAIL_PASS,
      },
    });
  }
  return transporter;
}

exports.sendOrderConfirmationEmail = async (order) => {
  try {
    if (!order || !order.customerInfo || !order.customerInfo.email) {
      console.warn(
        "Không tìm thấy thông tin email của khách hàng để gửi thông báo.",
      );
      return;
    }

    const {
      orderId,
      customerInfo,
      items,
      subTotal,
      vatAmount,
      total,
      paymentMethod,
      createdAt,
    } = order;
    const orderDate = createdAt
      ? new Date(createdAt).toLocaleDateString("vi-VN")
      : new Date().toLocaleDateString("vi-VN");

    const itemsRowsHtml = items
      .map(
        (item) => `
      <tr>
        <td style="padding: 12px; border-bottom: 1px solid #eef2f5; text-align: left; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          <div style="font-weight: 600; color: #2c3e50; font-size: 14px;">${item.name}</div>
          <div style="font-size: 12px; color: #7f8c8d; margin-top: 4px;">SKU: ${item.sku}</div>
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eef2f5; text-align: center; color: #2c3e50; font-size: 14px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          ${item.quantity}
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eef2f5; text-align: right; font-weight: 600; color: #2c3e50; font-size: 14px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          ${item.price.toLocaleString("vi-VN")} ₫
        </td>
        <td style="padding: 12px; border-bottom: 1px solid #eef2f5; text-align: right; font-weight: 700; color: #2c3e50; font-size: 14px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">
          ${(item.price * item.quantity).toLocaleString("vi-VN")} ₫
        </td>
      </tr>
    `,
      )
      .join("");

    const emailHtml = `
      <!DOCTYPE html>
      <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
        <title>Xác nhận đơn hàng #${orderId}</title>
      </head>
      <body style="margin: 0; padding: 0; background-color: #f4f6f8; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; -webkit-font-smoothing: antialiased;">
        <table width="100%" border="0" cellspacing="0" cellpadding="0" style="background-color: #f4f6f8; padding: 30px 10px;">
          <tr>
            <td align="center">
              <table width="600" border="0" cellspacing="0" cellpadding="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 4px 15px rgba(0,0,0,0.05); border: 1px solid #eef2f5;">
                <!-- Header -->
                <tr>
                  <td align="center" style="background-color: #78a22f; padding: 35px 20px; text-align: center;">
                    <h1 style="margin: 0; color: #ffffff; font-size: 26px; font-weight: 700; letter-spacing: 0.5px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">GIFT BASKETS</h1>
                    <p style="margin: 8px 0 0 0; color: #e8f4d9; font-size: 15px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Cảm ơn bạn đã đặt mua giỏ quà tại cửa hàng chúng tôi!</p>
                  </td>
                </tr>
                
                <!-- Body -->
                <tr>
                  <td style="padding: 30px 30px 15px 30px;">
                    <p style="margin: 0 0 15px 0; font-size: 16px; color: #2c3e50; line-height: 1.6;">
                      Xin chào <strong>${customerInfo.fullName || "Quý khách"}</strong>,
                    </p>
                    <p style="margin: 0 0 25px 0; font-size: 15px; color: #536473; line-height: 1.6;">
                      Chúng tôi rất vui mừng thông báo rằng đơn đặt hàng của bạn đã được nhận thành công và đang được xử lý. Dưới đây là thông tin chi tiết về đơn hàng của bạn.
                    </p>
                    
                    <!-- Thông tin chung của đơn hàng -->
                    <div style="background-color: #f8fafc; border-left: 4px solid #78a22f; padding: 15px; border-radius: 4px; margin-bottom: 25px;">
                      <table width="100%" border="0" cellspacing="0" cellpadding="5" style="font-size: 14px; color: #2c3e50;">
                        <tr>
                          <td width="150" style="font-weight: 600; color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Mã đơn hàng:</td>
                          <td style="font-weight: 700; color: #78a22f; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${orderId}</td>
                        </tr>
                        <tr>
                          <td style="font-weight: 600; color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Ngày đặt hàng:</td>
                          <td style="font-weight: 600; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${orderDate}</td>
                        </tr>
                        <tr>
                          <td style="font-weight: 600; color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">PT thanh toán:</td>
                          <td style="font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${paymentMethod === "COD" ? "Thanh toán bằng tiền mặt khi nhận hàng (COD)" : paymentMethod}</td>
                        </tr>
                      </table>
                    </div>
                    
                    <!-- Thông tin người nhận -->
                    <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 700; color: #2c3e50; border-bottom: 2px solid #f1f3f5; padding-bottom: 6px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">THÔNG TIN GIAO HÀNG</h3>
                    <table width="100%" border="0" cellspacing="0" cellpadding="5" style="font-size: 14px; color: #536473; margin-bottom: 25px;">
                      <tr>
                        <td width="110" style="font-weight: 600; color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Người nhận:</td>
                        <td style="font-weight: 600; color: #2c3e50; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${customerInfo.fullName}</td>
                      </tr>
                      <tr>
                        <td style="font-weight: 600; color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Điện thoại:</td>
                        <td style="color: #2c3e50; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${customerInfo.phone}</td>
                      </tr>
                      <tr>
                        <td style="font-weight: 600; color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Địa chỉ:</td>
                        <td style="color: #2c3e50; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${customerInfo.address}, ${customerInfo.ward}, ${customerInfo.province}</td>
                      </tr>
                      ${
                        customerInfo.notes
                          ? `
                      <tr>
                        <td style="font-weight: 600; color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Ghi chú:</td>
                        <td style="color: #2c3e50; font-style: italic; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">"${customerInfo.notes}"</td>
                      </tr>
                      `
                          : ""
                      }
                    </table>
                    
                    <!-- Chi tiết sản phẩm -->
                    <h3 style="margin: 0 0 12px 0; font-size: 16px; font-weight: 700; color: #2c3e50; border-bottom: 2px solid #f1f3f5; padding-bottom: 6px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">CHI TIẾT ĐƠN HÀNG</h3>
                    <table width="100%" border="0" cellspacing="0" cellpadding="0" style="margin-bottom: 20px;">
                      <thead>
                        <tr style="background-color: #f8fafc;">
                          <th style="padding: 10px 12px; text-align: left; font-size: 12px; font-weight: 700; color: #7f8c8d; text-transform: uppercase; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Sản phẩm</th>
                          <th style="padding: 10px 12px; text-align: center; font-size: 12px; font-weight: 700; color: #7f8c8d; text-transform: uppercase; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">SL</th>
                          <th style="padding: 10px 12px; text-align: right; font-size: 12px; font-weight: 700; color: #7f8c8d; text-transform: uppercase; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Đơn giá</th>
                          <th style="padding: 10px 12px; text-align: right; font-size: 12px; font-weight: 700; color: #7f8c8d; text-transform: uppercase; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Tổng cộng</th>
                        </tr>
                      </thead>
                      <tbody>
                        ${itemsRowsHtml}
                      </tbody>
                    </table>
                    
                    <!-- Tổng hợp chi phí -->
                    <table width="100%" border="0" cellspacing="0" cellpadding="8" style="font-size: 14px; color: #2c3e50; margin-bottom: 15px; background-color: #f8fafc; border-radius: 6px;">
                      <tr>
                        <td style="color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Tổng số phụ:</td>
                        <td align="right" style="font-weight: 600; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${subTotal.toLocaleString("vi-VN")} ₫</td>
                      </tr>
                      <tr>
                        <td style="color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Phí vận chuyển:</td>
                        <td align="right" style="color: #27ae60; font-weight: 600; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Miễn phí</td>
                      </tr>
                      <tr>
                        <td style="color: #7f8c8d; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Thuế VAT (8%):</td>
                        <td align="right" style="font-weight: 600; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${vatAmount.toLocaleString("vi-VN")} ₫</td>
                      </tr>
                      <tr style="border-top: 1px solid #eef2f5;">
                        <td style="font-size: 16px; font-weight: 700; color: #2c3e50; padding-top: 12px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">TỔNG CỘNG:</td>
                        <td align="right" style="font-size: 20px; font-weight: 700; color: #d35400; padding-top: 12px; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">${total.toLocaleString("vi-VN")} ₫</td>
                      </tr>
                    </table>
                  </td>
                </tr>
                
                <!-- Footer -->
                <tr>
                  <td align="center" style="background-color: #f8fafc; padding: 25px 20px; text-align: center; border-top: 1px solid #eef2f5; font-size: 12px; color: #95a5a6;">
                    <p style="margin: 0 0 8px 0; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">Nếu có bất kỳ thắc mắc nào, vui lòng liên hệ hotline: <strong style="color: #78a22f;">0918 330 360</strong></p>
                    <p style="margin: 0; font-family: 'Segoe UI', Roboto, Helvetica, Arial, sans-serif;">&copy; ${new Date().getFullYear()} Gift Baskets Store. All rights reserved.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
        </table>
      </body>
      </html>
    `;

    const mailOptions = {
      from: `"Gift Baskets Store" <${process.env.MAIL}>`,
      to: customerInfo.email,
      subject: `[Gift Baskets] Xác nhận đơn hàng thành công #${orderId}`,
      html: emailHtml,
    };

    const info = await getTransporter().sendMail(mailOptions);
    console.log(
      `Đã gửi email xác nhận đơn hàng thành công cho đơn #${orderId}. MessageID: ${info.messageId}`,
    );
    return info;
  } catch (error) {
    console.error(
      `Lỗi nghiêm trọng khi gửi email cho đơn hàng: ${error.message}`,
    );
    throw error;
  }
};
