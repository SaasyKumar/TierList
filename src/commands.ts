import { Command, Editor, MarkdownView } from 'obsidian';
import { TierListSettings } from 'settings';

export const insertDefaultTierListCommand = (settings: TierListSettings) => {
    return {
        id: 'default-tier-list-insert',
        name: 'Insert Default tier list',
        editorCallback: (editor: Editor, view: MarkdownView) => {
            const cursor = editor.getCursor();
            const text = constructDefaultTierList(settings);
            editor.replaceRange(text, cursor);
            const endPos = {
                line: cursor.line,
                ch: cursor.ch + text.length
            };
            editor.setCursor(endPos);
        },
    }
};

const constructDefaultTierList = (settings: TierListSettings) => {
    let text = '';
    const isDark = document.body.classList.contains("theme-dark");
    settings.tiers["default"].forEach(tier => {
        if (settings.useColors)
            text += isDark?`- <span style="background: ${tier.color};color:#000000;">${tier.name}</span>\n`:`- <span style="background: ${tier.color};">${tier.name}</span>\n`;
        else
            text += `- ${tier.name}\n`;
    })
    text += `- ${settings.unordered} \n`;
    text += `\t- \n`;
    text += `- ${settings.settings} ${settings.tag}\n`;
    return text;
}
export const insertCustomTierListCommand = (settings: TierListSettings) => {
    return {
        id: 'default-tier-list-insert',
        name: 'Insert Default tier list',
        editorCallback: (editor: Editor, view: MarkdownView) => {
            const cursor = editor.getCursor();
            const text = constructCustomTierList(settings);
            editor.replaceRange(text, cursor);
            const endPos = {
                line: cursor.line,
                ch: cursor.ch + text.length
            };
            editor.setCursor(endPos);
        },
    }
};
const constructCustomTierList = (settings: TierListSettings) => {
    let text = '';
    const isDark = document.body.classList.contains("theme-dark");
    settings.tiers["default"].forEach(tier => {
        if (settings.useColors)
            text += isDark?`- <span style="background: ${tier.color};color:#000000;">${tier.name}</span>\n`:`- <span style="background: ${tier.color};">${tier.name}</span>\n`;
        else
            text += `- ${tier.name}\n`;
    })
    text += `- ${settings.unordered} \n`;
    text += `\t- \n`;
    text += `- ${settings.settings} ${settings.tag}\n`;
    return text;
}