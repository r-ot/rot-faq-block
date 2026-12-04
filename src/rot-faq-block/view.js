const rotFaqCloseItem = ( item ) => {
	const question = item.querySelector( '.rot-faq-question' );
	const answer = item.querySelector( '.rot-faq-answer' );

	if ( ! question || ! answer ) {
		return;
	}

	question.setAttribute( 'aria-expanded', 'false' );

	answer.style.height = `${ answer.scrollHeight }px`;
	answer.offsetHeight;
	answer.style.height = '0px';

	window.setTimeout( () => {
		answer.hidden = true;
		answer.style.height = '';
	}, 220 );

	item.dispatchEvent(
		new CustomEvent( 'rotFaqClose', {
			bubbles: true,
			detail: {
				item,
				question,
				answer,
			},
		} )
	);
};

const rotFaqOpenItem = ( item ) => {
	const question = item.querySelector( '.rot-faq-question' );
	const answer = item.querySelector( '.rot-faq-answer' );

	if ( ! question || ! answer ) {
		return;
	}

	question.setAttribute( 'aria-expanded', 'true' );

	answer.hidden = false;
	answer.style.height = '0px';
	answer.offsetHeight;
	answer.style.height = `${ answer.scrollHeight }px`;

	window.setTimeout( () => {
		answer.style.height = '';
	}, 220 );

	item.dispatchEvent(
		new CustomEvent( 'rotFaqOpen', {
			bubbles: true,
			detail: {
				item,
				question,
				answer,
			},
		} )
	);
};

document.addEventListener( 'DOMContentLoaded', () => {
	const accordions = document.querySelectorAll( '.rot-faq-accordion' );

	accordions.forEach( ( accordion ) => {
		const questions = accordion.querySelectorAll( '.rot-faq-question' );

		questions.forEach( ( question ) => {
			question.addEventListener( 'click', () => {
				const item = question.closest( '.rot-faq-item' );

				if ( ! item ) {
					return;
				}

				const isExpanded = question.getAttribute( 'aria-expanded' ) === 'true';

				if ( isExpanded ) {
					rotFaqCloseItem( item );
					return;
				}

				accordion.querySelectorAll( '.rot-faq-item' ).forEach( ( otherItem ) => {
					if ( otherItem !== item ) {
						rotFaqCloseItem( otherItem );
					}
				} );

				rotFaqOpenItem( item );
			} );
		} );
	} );
} );