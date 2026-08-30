<?php
/**
 * @file plugins/generic/searchHighlight/SearchHighlightSettingsForm.php
 *
 * Copyright (c) 2026 Bugles (shaoyinzi654-source)
 * Distributed under the GNU GPL v3. For full terms see the file LICENSE.
 *
 * @class SearchHighlightSettingsForm
 *
 * @brief Settings form for the searchHighlight plugin.
 */

namespace APP\plugins\generic\searchHighlight;

use APP\template\TemplateManager;
use PKP\form\Form;

class SearchHighlightSettingsForm extends Form
{
    /** @var int */
    public $_contextId;

    /** @var object */
    public $_plugin;

    public function __construct($plugin, $contextId)
    {
        $this->_contextId = $contextId;
        $this->_plugin = $plugin;

        parent::__construct($plugin->getTemplateResource('settingsForm.tpl'));


        $this->addCheck(new \PKP\form\validation\FormValidatorPost($this));
        $this->addCheck(new \PKP\form\validation\FormValidatorCSRF($this));
    }

    public function initData()
    {
        $this->_data = [
			'highlight_color' => (string) $this->_plugin->getSetting($this->_contextId, 'highlight_color'),
        ];
        parent::initData();
    }

    public function readInputData()
    {
        $this->readUserVars([
			'highlight_color',
        ]);
    }

    public function fetch($request, $template = null, $display = false)
    {
        $templateMgr = TemplateManager::getManager($request);
        $templateMgr->assign('pluginName', $this->_plugin->getName());
        return parent::fetch($request, $template, $display);
    }

    public function execute(...$functionArgs)
    {
			$this->_plugin->updateSetting($this->_contextId, 'highlight_color', trim((string) $this->getData('highlight_color')), 'string');
        parent::execute(...$functionArgs);
    }
}

if (!PKP_STRICT_MODE) {
    class_alias('\APP\plugins\generic\searchHighlight\SearchHighlightSettingsForm', '\SearchHighlightSettingsForm');
}
