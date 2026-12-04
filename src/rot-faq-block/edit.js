import { __ } from '@wordpress/i18n';
import { Button, TextControl } from '@wordpress/components';
import { useBlockProps, RichText } from '@wordpress/block-editor';
import { useEffect } from '@wordpress/element';

import './editor.scss';

export default function Edit( { attributes, setAttributes } ) {
	const { items = [] } = attributes;
	const { blockUid = '' } = attributes;

	useEffect( () => {
		if ( blockUid ) {
			return;
		}

		setAttributes( {
			blockUid: `rot-faq-${ Math.random().toString( 36 ).slice( 2, 10 ) }`,
		} );
	}, [] );

	const updateItem = ( index, key, value ) => {
		const nextItems = [ ...items ];

		nextItems[ index ] = {
			...nextItems[ index ],
			[ key ]: value,
		};

		setAttributes( {
			items: nextItems,
		} );
	};

	const addItem = () => {
		setAttributes( {
			items: [
				...items,
				{
					question: '',
					answer: '',
				},
			],
		} );
	};

	const removeItem = ( index ) => {
		setAttributes( {
			items: items.filter( ( item, itemIndex ) => itemIndex !== index ),
		} );
	};

	return (
		<div { ...useBlockProps( { className: 'rot-faq-accordion-editor' } ) }>
			<div className="rot-faq-editor-head">
				<strong>{ __( 'r.ot FAQ Accordion', 'rot-faq-block' ) }</strong>
				<Button variant="primary" onClick={ addItem }>
					{ __( 'Frage hinzufügen', 'rot-faq-block' ) }
				</Button>
			</div>

			<div className="rot-faq-editor-items">
				{ items.map( ( item, index ) => (
					<div className="rot-faq-editor-item" key={ index }>
						<TextControl
							label={ __( 'Frage', 'rot-faq-block' ) }
							value={ item.question }
							onChange={ ( value ) => updateItem( index, 'question', value ) }
							__next40pxDefaultSize
						/>

						<div className="rot-faq-editor-richtext-wrap">
							<label className="rot-faq-editor-label">
								{ __( 'Antwort', 'rot-faq-block' ) }
							</label>

							<RichText
								tagName="div"
								className="rot-faq-editor-richtext"
								value={ item.answer }
								onChange={ ( value ) => updateItem( index, 'answer', value ) }
								placeholder={ __( 'Antwort eingeben …', 'rot-faq-block' ) }
								allowedFormats={ [
									'core/bold',
									'core/italic',
									'core/link',
								] }
							/>
						</div>

						<Button
							variant="secondary"
							isDestructive
							onClick={ () => removeItem( index ) }
						>
							{ __( 'Frage entfernen', 'rot-faq-block' ) }
						</Button>
					</div>
				) ) }
			</div>
		</div>
	);
}