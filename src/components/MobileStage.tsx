export default function MobileStage() {
  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#050912]">
      <img
        src="assets/bg-mobile.jpg"
        alt=""
        className="absolute inset-0 h-full w-full object-cover opacity-25"
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 85% 50% at 50% 25%, rgba(56, 189, 248, 0.14), transparent 72%), radial-gradient(ellipse 75% 45% at 80% 75%, rgba(255, 42, 133, 0.08), transparent 70%)",
        }}
      />
    </div>
  );
}
