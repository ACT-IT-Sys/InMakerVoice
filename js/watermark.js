// Watermark: mirrors the current logo (preset or uploaded) as a faint image behind the sheet.
// Geometry/opacity/grayscale come from config.watermark (+ layout/mode overrides) and are written
// as CSS variables on the sheet; visibility is the "watermark" section (Fields panel checkbox).
(() => {
  const { cfg, byId } = Invoice;
  const sheet = byId("invoiceSheet");
  const img = byId("watermark");
  const logo = byId("logoPreview");

  const unit = (v, u) => (typeof v === "number" ? `${v}${u}` : String(v)); // 360 -> "360px", "60%" stays
  const clamp01 = (v) => Math.min(1, Math.max(0, Number(v) || 0));

  const apply = () => {
    const o = Invoice.merged("watermark", cfg.watermark);
    const set = (name, value) => sheet.style.setProperty(name, value);
    set("--wm-w", unit(o.width, "px"));
    set("--wm-h", unit(o.height, "px"));
    set("--wm-x", unit(o.x, "%"));
    set("--wm-y", unit(o.y, "%"));
    set("--wm-opacity", clamp01(o.opacity));
    set("--wm-gray", clamp01(o.grayscale));

    const src = logo.getAttribute("src") || "";
    if (src && img.getAttribute("src") !== src) {
      img.classList.remove("is-broken");
      img.src = src;
    }
  };

  img.addEventListener("error", () => img.classList.add("is-broken"));

  Invoice.watermark = { apply };
})();
