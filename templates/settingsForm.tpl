{**
 * templates/settingsForm.tpl
 *
 * Copyright (c) 2026 Bugles (shaoyinzi654-source)
 * Distributed under the GNU GPL v3. For full terms see the file LICENSE.
 *
 * Settings form for the searchHighlight plugin.
 *}
<script>
	$(function() {ldelim}
		$('#searchHighlightSettingsForm').pkpHandler('$.pkp.controllers.form.AjaxFormHandler');
	{rdelim});
</script>

<form class="pkp_form" id="searchHighlightSettingsForm" method="post" action="{url router=PKP\core\PKPApplication::ROUTE_COMPONENT op="manage" category="generic" plugin=$pluginName verb="settings" save=true}">
	{csrf}
	{include file="controllers/notification/inPlaceNotification.tpl" notificationId="searchHighlightSettingsFormNotification"}

	<div id="description">{translate key="plugins.generic.searchHighlight.manager.settings.description"}</div>

	{fbvFormArea id="searchHighlightSettingsFormArea"}
		{fbvElement type="text" id="highlight_color" value=$highlight_color label="plugins.generic.searchHighlight.manager.settings.highlight_color" size=$fbvStyles.size.MEDIUM}
	{/fbvFormArea}

	{fbvFormButtons}

	<p><span class="formRequired">{translate key="common.requiredField"}</span></p>
</form>
