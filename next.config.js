const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  trailingSlash: true,
  images: { unoptimized: true },
  // username.github.io/저장소이름 형태로 GitHub Pages에 배포한다면
  // 아래 두 값을 저장소 이름으로 바꿔주세요. (예: "/저장소이름")
  basePath: "",
  assetPrefix: "",
};

// Export validation belongs to the production build; development serves dynamic
// routes directly, including Korean tag paths.
module.exports = (phase) => ({
  ...nextConfig,
  output: phase === PHASE_DEVELOPMENT_SERVER ? undefined : "export",
});
