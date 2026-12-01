import React from 'react'

export default function getNavLinkClass(props) {

    if (props.isActive) {
        return "px-4 py-1.5 rounded-full bg-orange-500 text-white font-medium text-sm transition";
    }
    return "px-3 py-1.5 text-neutral-300 hover:text-white text-sm transition";
}