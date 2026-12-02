
import Link from "next/link";

interface PrimaryButtonProps {
  text?: string;
  onClick?: () => void;
  className?: string;
  variant?: 'default' | 'large' | 'small';
  /** green: the main action. purple: a secondary one. */
  colorVariant?: 'green' | 'purple';
  href?: string;
  target?: "_self" | "_blank" | "_parent" | "_top";
  rel?: string;
};

export const PrimaryButton = ({ 
  text = "Contactanos", 
  onClick,
  className = "",
  variant = "default",
  colorVariant = "green",
  href,
  target,
  rel
}: PrimaryButtonProps) => {
  
  const sizeClasses = {
    small: "px-4 py-1.5 text-sm",
    default: "px-8 py-2",
    large: "px-10 py-3 text-lg"
  };

  const colorClasses = {
    green: "bg-brand-green text-neutral-950 hover:bg-brand-green-hover",
    purple: "bg-brand-purple text-white ring-1 ring-inset ring-white/20 hover:bg-brand-purple-hover"
  };

  const handleClick = () => {
    if (onClick) {
      onClick();
    } else {
      // Default behavior: scroll to contact section
      const element = document.getElementById('contacto');
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        });
      }
    }
  };

  const content = (
    <span className={`${sizeClasses[variant]} ${colorClasses[colorVariant]} block rounded-lg font-medium transition-colors duration-200`}>
      {text}
    </span>
  );

  if (href) {
    return (
      <div className={`flex justify-center ${className}`}>
        <Link href={href} target={target} rel={rel} className="relative inline-block cursor-pointer rounded-lg">
          {content}
        </Link>
      </div>
    );
  }

  return (
    <div className={`flex justify-center ${className}`}>
      <button className="relative cursor-pointer rounded-lg" onClick={handleClick}>
        {content}
      </button>
    </div>
  );
}
  