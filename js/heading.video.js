jQuery(function () { "use strict";

	jQuery(".featured-video iframe").each(function() {
		var $iframe = jQuery(this);
		if ($iframe.hasClass("vimeo") && $iframe.hasClass("mute")) {
			if (typeof $f !== "undefined") {
				var player = $f(this);
				player.addEvent('ready', function(player_id) {
					player = $f(player_id);
					player.api('setVolume', 0);
				});
			}
		}
		$iframe.on("load", function() {
			jQuery(window).resize();
			jQuery(this).parent().addClass('loaded');
		});
	});

	var featuredMediaContainer = jQuery('#content .featured-area');
	jQuery(window).on("resize", function() {
		var $video_container = jQuery('.featured-video', featuredMediaContainer);
		if ( ! $video_container) { return; }
		var bottomExcludeHeight = 0;
		// if (jQuery('iframe', $video_container).hasClass('youtube') || jQuery('iframe', $video_container).hasClass('vimeo')) {
		// 	bottomExcludeHeight = 60;
		// }
		var container_width = featuredMediaContainer.width(), container_height = featuredMediaContainer.height() + bottomExcludeHeight, container_aspect_ratio = container_height / container_width, video_aspect_ratio = 9/16, final_top = 'auto', final_left = 'auto', final_bottom = 'auto', final_right = 'auto', final_width, final_height, align_video = 'center center';

		if ($video_container.data('image-align')) {
			align_video = $video_container.data('image-align');
		}

		if (container_aspect_ratio > video_aspect_ratio) {
			final_width = container_height / video_aspect_ratio;
			final_height = container_height;
		} else {
			final_width = container_width;
			final_height = container_width * video_aspect_ratio;
		}
		if (align_video === 'left top' || align_video === 'center top' || align_video === 'right top') {
			final_top = 0;
		}
		if (align_video === 'left center' || align_video === 'right center' || align_video === 'center center') {
			final_top = (container_height - final_height) / 2;
		}
		if (align_video === 'left top' || align_video === 'left center' || align_video === 'left bottom') {
			final_left = 0;
		}
		if (align_video === 'center top' || align_video === 'center center' || align_video === 'center bottom') {
			final_left = (container_width - final_width) / 2;
		}
		if (align_video === 'right top' || align_video === 'right center' || align_video === 'right bottom') {
			final_right = 0;
		}
		if (align_video === 'left bottom' || align_video === 'center bottom' || align_video === 'right bottom') {
			final_bottom = 0;
		}

		jQuery('iframe,video', $video_container).css({ top: final_top, left: final_left, right: final_right, bottom: final_bottom, width: final_width, height: final_height });
	});

});

function onYouTubePlayerAPIReady() { // called automatically by YouTube API
	jQuery('.featured-video iframe.youtube.mute').each(function () {
		var featured_youtube_player = new YT.Player(jQuery(this).attr('id'), {
			events: {
				'onReady': function() {
					featured_youtube_player.mute();
				}
			}
		});
	});
}