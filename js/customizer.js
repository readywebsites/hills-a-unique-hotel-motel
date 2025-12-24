jQuery(function () { "use strict";

	// inline SVG logo to be able to change the fill color
	var $svg_logo = jQuery('.site-branding img[src$=".svg"]');
	if ($svg_logo.length > 0) {
		var logo_URL = $svg_logo.attr('src');
		jQuery.ajax({
			url      : logo_URL,
			method   : 'GET',
			dataType : 'xml'
		}).done(function(html) {
			var $svg = jQuery(html).find('svg');
			$svg = $svg.removeAttr('xmlns:a').removeAttr('style');
			$svg_logo.replaceWith($svg);
		});
	}

	var css = '<style id="hills-customizer">' +
		'@-moz-keyframes spin { 100% { -moz-transform: rotate(-360deg); } } @-webkit-keyframes spin { 100% { -webkit-transform: rotate(-360deg); } } @keyframes spin { 100% { transform: rotate(-360deg); } }' +
		'.customizer-toggle { position: absolute; z-index: 2; top: 0; right: 0; width: 0; height: 0; padding: 0; margin: 0; cursor: pointer; background: transparent; border-style: solid; border-width:  4em 0 0 4em; border-color: #222 transparent #222 transparent; text-decoration: none; text-indent: -999em; }' +
		'.customizer-toggle:hover, .customizer-toggle:focus, .customizer-toggle:active { color: #ccc; background: transparent; border-color: #222 transparent transparent transparent; text-decoration: none; }' +
		'.customizer-toggle:before { content: "\\e627"; position: absolute; top: -2.375em; right: 0.275em; font-family: "Hills Icons"; font-size: 1.5em; speak: none; font-style: normal; font-weight: normal; font-variant: normal; text-transform: none; line-height: 1; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale; text-indent: 0; -webkit-animation: spin 4s linear infinite; -moz-animation: spin 4s linear infinite; animation: spin 4s linear infinite; }' +
		'.customizer-toggle.toggle-on:before { content: "\\e601"; top: -1.85em; right: 0.8em; -webkit-animation: none; -moz-animation: none; animation: none; }' +
		'.customizerContainer { position: absolute; z-index: 1; top: -4em; right: 0; padding-right: 3.5em; padding-left: 0.5em; height: 4em; background-color: #222; }' +
		'.customizerContainer.toggled-on { top: 0; } ' +
		'.customizerContainer .scheme { float: left; margin: 0.5em 0.5em 0 0; width: 3em; height: 3em; cursor: pointer; outline: 0; } ' +
		'.customizerContainer .scheme:hover { outline: 2px solid #ccc; } ' +
		'.customizerContainer .scheme.active { outline: 2px solid #fff; } ' +
		'.customizerContainer .scheme .color1, .customizerContainer .scheme .color2, .customizerContainer .scheme .color3 { float: left; width: 50%; height: 3em; } ' +
		'.customizerContainer .scheme-default .color1 { background-color: #8f9e8b; } ' +
		'.customizerContainer .scheme-default .color2 { background-color: #f2e6b6; } ' +
		'.customizerContainer .scheme1 .color1 { background-color: #ff7f66; } ' +
		'.customizerContainer .scheme1 .color2 { background-color: #fff6e5; } ' +
		'.customizerContainer .scheme2 .color1 { background-color: #04bfbf; } ' +
		'.customizerContainer .scheme2 .color2 { background-color: #e7feed; } ' +
	'</style>';
	jQuery("head").find("link[rel='stylesheet']:last").after(css);

	var customizerContainer = jQuery('<div class="customizerContainer"><div class="scheme scheme-default" title="Default color scheme"><em class="color1"></em><em class="color2"></em></div><div class="scheme scheme1" data-file="css/style-scheme1.css" title="Alternative color scheme 1"><em class="color1"></em><em class="color2"></em></div><div class="scheme scheme2" data-file="css/style-scheme2.css" title="Alternative color scheme 2"><em class="color1"></em><em class="color2"></em></div></div>');

	jQuery('.page-wrapper').before(customizerContainer).before('<a class="customizer-toggle" aria-expanded="false">Toggle customizer</a>');

	jQuery('.customizerContainer .scheme').on('click', function(e) {
		if (jQuery(this).hasClass('active')) {
			return;
		} else {
			jQuery('.customizerContainer .scheme.active').removeClass('active');
			var schemeName = jQuery(this).attr('class').replace('scheme ',''), schemeFile = jQuery(this).data('file');
			jQuery(this).addClass('active');
			if ( schemeName !== 'scheme-default') {
				if (jQuery('#hills-customizer-scheme').length == 0) {
					jQuery('<link id="hills-customizer-scheme" href="' + schemeFile + '" rel="stylesheet" type="text/css">').appendTo(jQuery('head'));
				} else {
					jQuery('#hills-customizer-scheme').attr('href', schemeFile);
				}
				jQuery.cookie('colorScheme', schemeName, { expires: 14, path: '/' });
			} else {
				jQuery('#hills-customizer-scheme').remove();
				jQuery.cookie('colorScheme', '', { expires: -1, path: '/' });
			}
		}
		e.preventDefault();
	});

	if (jQuery.cookie && (jQuery.cookie('colorScheme') === 'scheme1' || jQuery.cookie('colorScheme') === 'scheme2')) {
		jQuery('.customizerContainer .' + jQuery.cookie('colorScheme')).triggerHandler('click');
	} else {
		jQuery('.customizerContainer .scheme-default').addClass('active');
	}

	jQuery('.customizer-toggle').on('click', function() {
		jQuery(this).toggleClass('toggle-on');
		customizerContainer.toggleClass('toggled-on');
		if (jQuery(customizerContainer).hasClass('toggled-on')) {
			jQuery(this).attr('aria-expanded', 'true');
			customizerContainer.attr('aria-expanded', 'true');
		} else {
			jQuery(this).attr('aria-expanded', 'false');
			customizerContainer.attr('aria-expanded', 'false');
		}
	});

});

/* jQuery Cookie * https://github.com/carhartl/jquery-cookie */
(function(factory){if(typeof define==="function"&&define.amd)define(["jquery"],factory);else factory(jQuery)})(function($){var pluses=/\+/g;function raw(s){return s}function decoded(s){return decodeURIComponent(s.replace(pluses," "))}function converted(s){if(s.indexOf('"')===0)s=s.slice(1,-1).replace(/\\"/g,'"').replace(/\\\\/g,"\\");try{return config.json?JSON.parse(s):s}catch(er){}}var config=$.cookie=function(key,value,options){if(value!==undefined){options=$.extend({},config.defaults,options);if(typeof options.expires==="number"){var days=options.expires,t=options.expires=new Date;t.setDate(t.getDate()+days)}value=config.json?JSON.stringify(value):String(value);return document.cookie=[config.raw?key:encodeURIComponent(key),"=",config.raw?value:encodeURIComponent(value),options.expires?"; expires="+options.expires.toUTCString():"",options.path?"; path="+options.path:"",options.domain?"; domain="+options.domain:"",options.secure?"; secure":""].join("")}var decode=config.raw?raw:decoded;var cookies=document.cookie.split("; ");var result=key?undefined:{};for(var i=0,l=cookies.length;i<l;i++){var parts=cookies[i].split("=");var name=decode(parts.shift());var cookie=decode(parts.join("="));if(key&&key===name){result=converted(cookie);break}if(!key)result[name]=converted(cookie)}return result};config.defaults={};$.removeCookie=function(key,options){if($.cookie(key)!==undefined){$.cookie(key,"",$.extend(options,{expires:-1}));return true}return false}});