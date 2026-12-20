"use client";

import { useState } from "react";
import { Github } from "lucide-react";

export function GitHubIdentity() {
  const [failed, setFailed] = useState(false);
  return <a className="github-identity" href="https://github.com/joaoguilhermecarv12-lgtm"
    target="_blank" rel="noreferrer">
    {failed ? <span className="github-avatar"><Github size={16} /></span> :
      // The public avatar follows the GitHub account recorded in the repository remote.
      // eslint-disable-next-line @next/next/no-img-element
      <img className="github-avatar" src="https://github.com/joaoguilhermecarv12-lgtm.png?size=64"
        width={28} height={28} alt="" loading="lazy" onError={() => setFailed(true)} />}
    <span>joaoguilhermecarv12-lgtm</span>
  </a>;
}
