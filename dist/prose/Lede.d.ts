/**
 * @fileoverview Lede: the opening paragraph of a page, larger and quieter
 * than the text under it. Renders on a server.
 *
 * @module packages/react/src/prose/Lede
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */
import type { JSX, ReactNode } from 'react';
/**
 * Props of Lede.
 *
 * @interface LedeProps
 * @property {ReactNode} children - Paragraph text.
 */
export interface LedeProps {
    readonly children: ReactNode;
}
/**
 * Renders an opening paragraph.
 *
 * @component
 * @param {LedeProps} props - Component props.
 * @returns {JSX.Element} Paragraph.
 */
export declare const Lede: ({ children }: LedeProps) => JSX.Element;
