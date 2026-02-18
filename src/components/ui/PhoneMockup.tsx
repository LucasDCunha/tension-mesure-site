import Image from "next/image";

interface PhoneMockupProps {
  src: string;
  alt: string;
  priority?: boolean;
  className?: string;
}

export function PhoneMockup({
  src,
  alt,
  priority = false,
  className = "",
}: PhoneMockupProps) {
  return (
    <div className={`relative mx-auto w-[260px] flex-shrink-0 ${className}`}>
      <div className="rounded-[2.5rem] border-[6px] border-gray-900 bg-gray-900 p-[2px] shadow-2xl">
        {/* Notch */}
        <div className="absolute top-0 left-1/2 z-10 h-5 w-20 -translate-x-1/2 rounded-b-2xl bg-gray-900" />
        {/* Screen */}
        <div className="overflow-hidden rounded-[2.2rem] bg-white">
          <Image
            src={src}
            alt={alt}
            width={390}
            height={844}
            className="h-auto w-full"
            priority={priority}
          />
        </div>
      </div>
    </div>
  );
}
