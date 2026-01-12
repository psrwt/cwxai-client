import React from 'react';
import { LinkIcon } from '../Icons/CustomIcons';
import { useTheme } from '@/context/ThemeContext';

export default function ShowSourcesBtn({ sectionId, onShowSources }) {
    const { theme } = useTheme();

    const baseStyles = `flex items-center gap-2 p-1 md:px-4 md:py-2 rounded-4xl text-sm transition-all duration-200 font-medium`;
    const lightThemeStyles = `border-[0.1px] border-gray-300 bg-gray-100 text-gray-900 hover:bg-gray-200`;
    const darkThemeStyles = `border-[0.1px] border-gray-900  text-white hover:bg-zinc-700`;

    return (
        <button
            onClick={() => { onShowSources(sectionId)}}
            className={`${baseStyles} ${theme === 'light' ? lightThemeStyles : darkThemeStyles}`}
        >
            <LinkIcon height="20" width="20" />
            <span className=' hidden md:flex'>Sources</span>
        </button>
    );
}
