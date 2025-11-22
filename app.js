// 👉 Hàm chuyển tab (ẩn/hiện từng phần)
function showTab(tabId) {
  const panels = document.querySelectorAll(".content-panel");
  const tabs = document.querySelectorAll(".tab");

  // Ẩn tất cả panel
  panels.forEach(panel => panel.classList.remove("active"));

  // Bỏ trạng thái active khỏi tất cả tab
  tabs.forEach(tab => tab.classList.remove("active"));

  // Hiển thị panel tương ứng
  const targetPanel = document.getElementById(tabId);
  if (targetPanel) targetPanel.classList.add("active");

  // Kích hoạt tab tương ứng
  const clickedTab = Array.from(tabs).find(tab =>
    tab.textContent.includes(
      tabId === "checkin"
        ? "Check-in"
        : tabId === "checkout"
        ? "Check-out"
        : tabId === "staff"
        ? "Hỗ trợ"
        : "Báo cáo"
    )
  );
  if (clickedTab) clickedTab.classList.add("active");
}

// 👉 Đóng tất cả modal trước khi mở modal mới
function closeAllModals() {
  document.querySelectorAll(".modal").forEach(m => m.remove());
}

// 👉 Mở modal Check-in
function openCheckinModal(mssv, name, room) {
  closeAllModals(); // Xóa modal cũ nếu có

  const modal = document.createElement("div");
  modal.classList.add("modal", "active");
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>✅ Xác nhận Check-in</h2>
        <button class="close-btn">&times;</button>
      </div>
      <div class="info-card">
        <div class="info-row"><span class="info-label">Mã sinh viên:</span> ${mssv}</div>
        <div class="info-row"><span class="info-label">Họ tên:</span> ${name}</div>
        <div class="info-row"><span class="info-label">Phòng:</span> ${room}</div>
        <div class="info-row"><span class="info-label">Ngày check-in:</span> ${new Date().toLocaleDateString("vi-VN")}</div>
      </div>
      <div class="form-group">
        <label>Tình trạng phòng</label>
        <select>
          <option>Tốt</option>
          <option>Cần sửa chữa nhỏ</option>
          <option>Cần bảo trì</option>
        </select>
      </div>
      <div class="form-group">
        <label>Ghi chú</label>
        <input type="text" placeholder="Nhập ghi chú nếu có...">
      </div>
      <div class="alert alert-success">
        <span style="font-size:20px;">✓</span>
        <span>Sinh viên đã được ghi nhận check-in thành công!</span>
      </div>
      <div style="text-align:right; margin-top:20px;">
        <button class="btn btn-primary" onclick="confirmCheckin('${name}')">Lưu</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Đóng modal khi click ❌ hoặc click ra ngoài
  modal.querySelector(".close-btn").onclick = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) modal.remove(); };
}

// 👉 Mở modal Check-out
function openCheckoutModal(mssv, name, room) {
  closeAllModals(); // Xóa modal cũ nếu có

  const modal = document.createElement("div");
  modal.classList.add("modal", "active");
  modal.innerHTML = `
    <div class="modal-content">
      <div class="modal-header">
        <h2>📤 Xác nhận Check-out</h2>
        <button class="close-btn">&times;</button>
      </div>
      <div class="info-card">
        <div class="info-row"><span class="info-label">Mã sinh viên:</span> ${mssv}</div>
        <div class="info-row"><span class="info-label">Họ tên:</span> ${name}</div>
        <div class="info-row"><span class="info-label">Phòng hiện tại:</span> ${room}</div>
        <div class="info-row"><span class="info-label">Ngày check-out:</span> ${new Date().toLocaleDateString("vi-VN")}</div>
      </div>
      <div class="form-group">
        <label>Ghi chú</label>
        <input type="text" placeholder="Nhập ghi chú nếu có...">
      </div>
      <div class="alert alert-success">
        <span style="font-size:20px;">✓</span>
        <span>Sinh viên đã được xác nhận check-out và phòng được trống.</span>
      </div>
      <div style="text-align:right; margin-top:20px;">
        <button class="btn btn-primary" onclick="confirmCheckout('${name}')">Hoàn tất</button>
      </div>
    </div>
  `;
  document.body.appendChild(modal);

  // Đóng modal khi click ❌ hoặc click ra ngoài
  modal.querySelector(".close-btn").onclick = () => modal.remove();
  modal.onclick = e => { if (e.target === modal) modal.remove(); };
}

// 👉 Xử lý sau khi nhấn "Lưu" trong Check-in
function confirmCheckin(name) {
  alert(`✅ Check-in thành công cho sinh viên: ${name}`);
  closeAllModals();
}

// 👉 Xử lý sau khi nhấn "Hoàn tất" trong Check-out
function confirmCheckout(name) {
  alert(`📤 Check-out thành công cho sinh viên: ${name}`);
  closeAllModals();
}

// 👉 Xử lý hỗ trợ nhân viên
function processSupport() {
  const mssv = document.getElementById("supportMSSV").value.trim();
  const type = document.getElementById("supportType").value;
  const reason = document.getElementById("supportReason").value.trim();

  if (!mssv || !reason) {
    alert("⚠️ Vui lòng nhập đầy đủ thông tin hỗ trợ!");
    return;
  }

  alert(`✅ Đã xử lý hỗ trợ cho ${mssv} (${type === "checkin" ? "Check-in hộ" : "Check-out hộ"}).\nLý do: ${reason}`);
}

// 👉 Xuất báo cáo (demo)
function exportReport() {
  alert("📊 Báo cáo đã được xuất thành công (Excel hoặc PDF)!");
}

// 👉 Tìm kiếm sinh viên (demo)
function searchStudent() {
  alert("🔍 Hệ thống đang tìm kiếm sinh viên...");
}
