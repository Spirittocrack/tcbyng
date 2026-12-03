// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import github from "@lobehub/icons-static-svg/icons/github.svg";

export function GitHubMark() {
  return (
    <span
      aria-hidden
      className="inline-block size-4 bg-current"
      style={{ mask: `url("${github}") center / contain no-repeat` }}
    />
  );
}
