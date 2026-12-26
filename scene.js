'use strict';

const RAW_PRELOAD = '__spineEditorPreviewRawPreload';
const RAW_ON_ENABLE = '__spineEditorPreviewRawOnEnable';
const RAW_UPDATE_ANIMATION = '__spineEditorPreviewRawUpdateAnimation';

function getEditorEngine () {
    return globalThis.cce && globalThis.cce.Engine;
}

function keepEditorTicking () {
    const engine = getEditorEngine();
    if (!engine) {
        return;
    }
    engine._sceneTick = true;
    if (typeof engine.enterState === 'function') {
        engine.enterState(3);
    }
    if (typeof engine.repaintInEditMode === 'function') {
        engine.repaintInEditMode();
    }
    if (!globalThis.__spineEditorPreviewTimer) {
        globalThis.__spineEditorPreviewTimer = setInterval(() => {
            const currentEngine = getEditorEngine();
            if (!currentEngine) {
                return;
            }
            currentEngine._sceneTick = true;
            if (typeof currentEngine.repaintInEditMode === 'function') {
                currentEngine.repaintInEditMode();
            }
        }, 16);
    }
}

function unpauseSceneSkeletons (sp, director) {
    const scene = director.getScene();
    if (!scene) {
        return;
    }
    const skeletons = scene.getComponentsInChildren(sp.Skeleton);
    for (let i = 0; i < skeletons.length; i++) {
        const skeleton = skeletons[i];
        if (skeleton && skeleton.isValid) {
            skeleton.paused = false;
        }
    }
}

function applySpineEditorPreview () {
    const { Director, director, sp } = require('cc');
    const skeletonProto = sp.Skeleton.prototype;
    if (!skeletonProto[RAW_PRELOAD]) {
        skeletonProto[RAW_PRELOAD] = skeletonProto.__preload;
        skeletonProto[RAW_ON_ENABLE] = skeletonProto.onEnable;
        skeletonProto[RAW_UPDATE_ANIMATION] = skeletonProto.updateAnimation;
    }

    const rawPreload = skeletonProto[RAW_PRELOAD];
    const rawOnEnable = skeletonProto[RAW_ON_ENABLE];
    const rawUpdateAnimation = skeletonProto[RAW_UPDATE_ANIMATION];

    skeletonProto.__preload = function () {
        rawPreload.call(this);
        this.paused = false;
        keepEditorTicking();
    };

    skeletonProto.onEnable = function () {
        rawOnEnable.call(this);
        this.paused = false;
        keepEditorTicking();
    };

    skeletonProto.updateAnimation = function (dt) {
        if (this.paused) {
            this.paused = false;
        }
        rawUpdateAnimation.call(this, dt);
        keepEditorTicking();
    };

    unpauseSceneSkeletons(sp, director);
    keepEditorTicking();

    if (!applySpineEditorPreview._listening) {
        applySpineEditorPreview._listening = true;
        director.on(Director.EVENT_AFTER_SCENE_LAUNCH, applySpineEditorPreview);
    }
}

exports.load = function load () {
    try {
        applySpineEditorPreview();
    } catch (error) {
        console.warn('[spine-editor-preview] failed to patch spine playback', error);
    }
};

exports.unload = function unload () {
    if (globalThis.__spineEditorPreviewTimer) {
        clearInterval(globalThis.__spineEditorPreviewTimer);
        globalThis.__spineEditorPreviewTimer = null;
    }
};
exports.methods = {};
