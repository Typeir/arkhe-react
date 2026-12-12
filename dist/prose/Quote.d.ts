/**
 * @fileoverview Quote: a block quotation on a ruled edge. A `cite` element
 * among its children is drawn as the source line. Renders on a server.
 *
 * @module packages/react/src/prose/Quote
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */
import type { JSX, ReactNode } from 'react';
/**
 * Props of Quote.
 *
 * @interface QuoteProps
 * @property {ReactNode} children - Quoted text, then an optional `cite` naming the source.
 */
export interface QuoteProps {
    readonly children: ReactNode;
}
/**
 * Renders a block quotation.
 *
 * @component
 * @param {QuoteProps} props - Component props.
 * @returns {JSX.Element} Block quotation.
 */
export declare const Quote: ({ children }: QuoteProps) => JSX.Element;
