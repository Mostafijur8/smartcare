import Link from "next/link";

export default function UnauthorizedPage() {
  return <main className="error-page"><div><span className="error-code">ACCESS RESTRICTED</span><h1>This workspace needs permission.</h1><p>This demo page does not grant access to private hospital information.</p><Link className="button button-dark" href="/">Return to SmartCare</Link></div></main>;
}
