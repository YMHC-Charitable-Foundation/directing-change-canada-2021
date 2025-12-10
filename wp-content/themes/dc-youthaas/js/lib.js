jQuery(document).ready(function(){
     if (jQuery.browser.msie && jQuery.browser.version==8) { jQuery(window).load(function() { try{Typekit.load();}catch(e){}}); } else { try{Typekit.load();}catch(e){} }

	jQuery(".in_select a").fadeTo("fast", 1.0); // This sets the opacity of the thumbs to fade down to 30% when the page loads

	addFadeEffect(".in_select a");
	addFadeEffect("a.block_green");
	addFadeEffect("a.block_orange");
	addFadeEffect("a.block_blue");
	addFadeEffect(".submit_button button");
	addFadeEffect("p.cf-sb");
    
    jQuery('div.vote_item form ul li:last-child').css("margin-right","0px"); 
     
});
function addFadeEffect(tagid) {
	jQuery(tagid).hover(function(){
	jQuery(this).fadeTo("fast", 0.7); // This should set the opacity to 100% on hover
	},function(){
	jQuery(this).fadeTo("fast", 1.0); // This should set the opacity back to 30% on mouseout
	});
}

function viewContent(obj){  
    var cl = jQuery(obj).hasClass('minus');
    if (cl == true){
        jQuery(obj).parent().find("div.slide").slideToggle('slow');
        jQuery(obj).replaceWith('<a href="#" class="plus" onclick="viewContent(this);return false;"></a>');
    }else {
        jQuery(obj).parent().find("div.slide").slideToggle('slow');
        jQuery(obj).replaceWith('<a href="#" class="minus" onclick="viewContent(this);return false;"></a>');
    }
}

function toTop(){
    jQuery("body,html").animate({"scrollTop":0},300);
}