import { rem } from 'polished';
import styled from 'styled-components';
import SvgWrapper from './svgWrapper';

const DEFAULT_SIZE = 24;
const DEFAULT_STROKE_WIDTH = 1.5;

export const StyledIcon = styled(SvgWrapper).withConfig({
	shouldForwardProp: (prop) =>
		!['$size', '$strokeColor', '$strokeWidth'].includes(String(prop)),
}) <{
	$size?: number;
	$strokeColor?: string;
	$strokeWidth?: number;
}>`
	width: ${({ $size }) => ($size ? rem($size) : rem(DEFAULT_SIZE))};
	height: ${({ $size }) => ($size ? rem($size) : rem(DEFAULT_SIZE))};
	flex-shrink: 0;
	stroke: ${({ $strokeColor }) => ($strokeColor ? `${$strokeColor}` : 'currentColor')};
	stroke-width: ${({ $strokeWidth }) =>
		$strokeWidth !== undefined && $strokeWidth !== null ? `${rem($strokeWidth)}` : rem(DEFAULT_STROKE_WIDTH)};
`;
