<?php
// This file is generated. Do not modify it manually.
return array(
	'rot-faq-block' => array(
		'$schema' => 'https://schemas.wp.org/trunk/block.json',
		'apiVersion' => 3,
		'name' => 'rot/faq-accordion',
		'version' => '0.1.3',
		'title' => 'FAQ Accordion',
		'category' => 'widgets',
		'icon' => 'editor-help',
		'description' => 'Ein hübscher Accordion-Block für häufige Fragen.',
		'supports' => array(
			'html' => false,
			'align' => array(
				'wide',
				'full'
			)
		),
		'attributes' => array(
			'blockUid' => array(
				'type' => 'string',
				'default' => ''
			),
			'items' => array(
				'type' => 'array',
				'default' => array(
					array(
						'question' => 'Was ist denn die Frage?',
						'answer' => 'Hier steht die dazupassende Antwort drin.'
					)
				)
			)
		),
		'textdomain' => 'rot-faq-block',
		'editorScript' => 'file:./index.js',
		'viewScript' => 'file:./view.js',
		'editorStyle' => 'file:./index.css',
		'style' => 'file:./style-index.css'
	)
);
