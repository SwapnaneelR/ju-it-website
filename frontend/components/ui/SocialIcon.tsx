import {
  FaFacebookF,
  FaInstagram,
  FaLinkedinIn,
  FaXTwitter,
  FaYoutube
} from "react-icons/fa6";

const icons = {
  instagram: FaInstagram,
  facebook: FaFacebookF,
  x: FaXTwitter,
  linkedin: FaLinkedinIn,
  youtube: FaYoutube
};

export type SocialIconName = keyof typeof icons;

export function SocialIcon({
  icon,
  className,
}: {
  icon: SocialIconName;
  className?: string;
}) {
  const Icon = icons[icon];

  return <Icon aria-hidden="true" className={className} />;
}
