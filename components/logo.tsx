import Image from "next/image";
import LogoImage from "../public/logo.png";

export function Logo({
  className,
  eager,
}: {
  className?: string;
  eager?: boolean;
}) {
  return (
    <Image
      src={LogoImage}
      alt="ASPIRE Lab Logo"
      className={`object-contain ${className}`}
      loading={eager ? "eager" : undefined}
    />
  );
}
