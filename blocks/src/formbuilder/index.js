/**
 * Registers a new block provided a unique name and an object defining its behavior.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */
import { registerBlockType } from '@wordpress/blocks';

/**
 * Lets webpack process CSS, SASS or SCSS files referenced in JavaScript files.
 * All files containing `style` keyword are bundled together. The code used
 * gets applied both to the front of your site and to the editor.
 *
 * @see https://www.npmjs.com/package/@wordpress/scripts#using-css
 */
import './style.scss';

/**
 * Internal dependencies
 */
import Edit from './edit';
import save from './save';
import metadata from './block.json';

import './store/conditionsStore';
import './store/dynamicValuesStore';
import './filters/addButtonToInnerBlocks';
import './filters/hasConditionsIndicator';
import './filters/addHiddenAttribute';
import './filters/addBlockName.js';
import './filters/addFineGrainRequiredToggles.js';

/**
 * Every block starts by registering a new block type definition.
 *
 * @see https://developer.wordpress.org/block-editor/reference-guides/block-api/block-registration/
 */


const TEMPLATE = [
	[
		'tsjippy-forms/input',
		{
			name: 'user-id',
			type: 'hidden',
			dynamicValue: 'user_id',
		},
	],
];

registerBlockType( metadata.name, {
	template: TEMPLATE,
	edit: Edit,
	save,
} );