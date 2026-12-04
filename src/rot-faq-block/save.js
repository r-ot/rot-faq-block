import { RichText, useBlockProps } from '@wordpress/block-editor';

export default function save( { attributes } ) {
	const { items = [], blockUid = 'rot-faq' } = attributes;

	return (
		<div { ...useBlockProps.save( { className: 'rot-faq-accordion' } ) }>
			{ items.map( ( item, index ) => {
				const panelId = `${ blockUid }-answer-${ index }`;

				return (
					<div className="rot-faq-item" key={ index }>
						<h3 className="rot-faq-question-heading">
							<button
								className="rot-faq-question"
								type="button"
								aria-expanded="false"
								aria-controls={ panelId }
							>
								<span className="rot-faq-question-text">{ item.question }</span>
								<span className="rot-faq-icon" aria-hidden="true"></span>
							</button>
						</h3>

						<RichText.Content
							tagName="div"
							className="rot-faq-answer"
							id={ panelId }
							value={ item.answer }
							hidden
						/>
					</div>
				);
			} ) }
		</div>
	);
}