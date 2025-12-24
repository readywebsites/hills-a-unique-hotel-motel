/* enable CSS features that have JavaScript */
jQuery('html').removeClass('no-js');

jQuery(function () { "use strict";

	var siteMenu = jQuery('#site-navigation'), sidebarContainer = jQuery('.sidebar-inner');
	jQuery('.menu-item-has-children > a', siteMenu).after('<button class="dropdown-toggle" aria-expanded="false">Toggle submenu</button>');

	jQuery('.current-menu-ancestor > button', siteMenu).addClass('toggle-on');
	jQuery('.current-menu-ancestor > .sub-menu', siteMenu).addClass( 'toggled-on');

	jQuery('.dropdown-toggle').on('click', function(e) {
		var toggle = jQuery(this);
		e.preventDefault();
		toggle.toggleClass('toggle-on').attr('aria-expanded', toggle.attr('aria-expanded') === 'false' ? 'true' : 'false');
		toggle.next('.children, .sub-menu').toggleClass('toggled-on');
	});

	jQuery('.menu-toggle').on('click', function() {
		jQuery(this).toggleClass('toggle-on');
		sidebarContainer.toggleClass('toggled-on');
		if (jQuery(sidebarContainer).hasClass('toggled-on')) {
			jQuery(this).attr('aria-expanded', 'true');
			sidebarContainer.attr('aria-expanded', 'true');
		} else {
			jQuery(this).attr('aria-expanded', 'false');
			sidebarContainer.attr('aria-expanded', 'false');
		}
	});

	jQuery('.tabs a').on('click', function (e) {
		var $parent = jQuery(this).parent();
		e.preventDefault();
		if ($parent.hasClass('active')) return;
		$parent.siblings('li').each(function() {
			jQuery(this).removeClass('active');
			jQuery(jQuery(this).find('a').attr('href')).removeClass('active');
		});
		$parent.addClass('active');
		var hash = $parent.find('a').attr('href');
		jQuery(hash).addClass('active');
	});

});
