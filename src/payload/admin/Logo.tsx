/* eslint-disable @next/next/no-img-element -- admin graphics are tiny static SVGs */
export function Logo() {
  return (
    <div className="pits-login-logo">
      <img src="/images/brand/pits-logo.svg" alt="PITS Data Recovery" width={150} height={87} />
      <span>Admin</span>
    </div>
  )
}
