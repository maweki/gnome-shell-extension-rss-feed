/*
 * RSS Feed extension for GNOME Shell
 *
 * Copyright (C) 2015
 *     Tomas Gazovic <gazovic.tomasgmail.com>,
 *     Janka Gazovicova <jana.gazovicova@gmail.com>
 *
 * This file is part of gnome-shell-extension-rss-feed.
 *
 * gnome-shell-extension-rss-feed is free software: you can redistribute it and/or modify
 * it under the terms of the GNU General Public License as published by
 * the Free Software Foundation, either version 3 of the License, or
 * (at your option) any later version.
 *
 * gnome-shell-extension-rss-feed is distributed in the hope that it will be useful,
 * but WITHOUT ANY WARRANTY; without even the implied warranty of
 * MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
 * GNU General Public License for more details.
 *
 * You should have received a copy of the GNU General Public License
 * along with gnome-shell-extension-rss-feed.  If not, see <http://www.gnu.org/licenses/>.
 */

const Me = imports.misc.extensionUtils.getCurrentExtension();
//const Log = Me.imports.logger;

/*
 *  Base 'abstract' class for RSS parser. Every format inherits from this class
 *  and must implements all empty methods
 */
const BaseParser = class BaseParser {
    constructor(root) {
        this._root = root;
        this.Items = [];
        this.Publisher = {
            Title: '',
            HttpLink: '',
            Description: '',
            PublishDate: ''
        };
    }

    _initItem() {
        let item = {
            Title: '',
            HttpLink: '',
            Description: '',
            Author: '',
            Contributor: '',
            PublishDate: ''
        };

        return item;
    }

    clear() {
        while(this.Items.length > 0)
            this.Items.pop();
        this.Publisher.Title = '';
        this.Publisher.HttpLink = '';
        this.Publisher.Description = '';
        this.Publisher.PublishDate = '';
    }

    parse() {
        // child classes implements this 'abstract' function
    }

    _parsePublisher(childElements) {
        // child classes implements this 'abstract' function
    }

    _parseItem(itemElements) {
        // child classes implements this 'abstract' function
    }
};
