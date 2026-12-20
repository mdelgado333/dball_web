import Image from 'next/image'
import Link from 'next/link'

export default function Footer() {
    
    return (
        <div className="row-start-3 flex gap-6 flex-wrap items-center justify-center">
        <Link href={"/privacidad"} className='flex items-center gap-2 hover:underline hover:underline-offset-4'>
        <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Privacidad
        </Link>
        <Link href={"/refundpolicy"} className='flex items-center gap-2 hover:underline hover:underline-offset-4'>
            <Image
                aria-hidden
                src="/window.svg"
                alt="Window icon"
                width={16}
                height={16}
            />
            Refund Policy
        </Link>
        <Link href={"/terminos"} className='flex items-center gap-2 hover:underline hover:underline-offset-4'>
          <Image
            aria-hidden
            src="/globe.svg"
            alt="Globe icon"
            width={16}
            height={16}
          />
          Términos
        </Link>
        <Link href={"/soporte"} className='flex items-center gap-2 hover:underline hover:underline-offset-4'>
          <Image
            aria-hidden
            src="/file.svg"
            alt="File icon"
            width={16}
            height={16}
          />
          Soporte
        </Link>
      </div>
    )
}