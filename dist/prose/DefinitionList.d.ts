/**
 * @fileoverview DefinitionList: a native `dl` drawn as two columns, terms
 * beside their descriptions. Renders on a server.
 *
 * @module packages/react/src/prose/DefinitionList
 * @version 1.0.0
 * @author Typeir
 * @since 0.6.0
 */
import type { JSX, ReactNode } from 'react';
/**
 * Props of DefinitionList.
 *
 * @interface DefinitionListProps
 * @property {ReactNode} children - `dt` and `dd` elements, in pairs.
 */
export interface DefinitionListProps {
    readonly children: ReactNode;
}
/**
 * Renders terms beside their descriptions.
 *
 * @component
 * @param {DefinitionListProps} props - Component props.
 * @returns {JSX.Element} Description list.
 */
export declare const DefinitionList: ({ children, }: DefinitionListProps) => JSX.Element;
