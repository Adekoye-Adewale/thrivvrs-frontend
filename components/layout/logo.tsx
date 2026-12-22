import Image from 'next/image'
import React from 'react'

export default function Logo() {
    return (
        <Image 
            src={'/thrivvrs-logo.png'}
            alt={'thrivvrs brand logo'}
            title={'thrivvrs brand logo'}
            width={500}
            height={252}
        />
    )
}
