declare const _default: typeof __VLS_export;
export default _default;
declare const __VLS_export: __VLS_WithSlots<typeof __VLS_base, __VLS_Slots>;
type __VLS_WithSlots<T, S> = T & (new () => {
    $slots: S;
});
declare const __VLS_base: import("vue").DefineComponent<import("vue").ExtractPropTypes<{
    maxConcurrentUploads: {
        type: NumberConstructor;
        default: number;
    };
    useChunkedUpload: {
        type: BooleanConstructor;
        default: boolean;
    };
    chunkSize: {
        type: NumberConstructor;
        default: number;
    };
    chunkSizeThreshold: {
        type: NumberConstructor;
        default: number;
    };
    batchFileConcurrentUploads: {
        type: NumberConstructor;
        default: number;
    };
    batchChunkConcurrentUploads: {
        type: NumberConstructor;
        default: number;
    };
    fileInputAttrs: {
        type: ObjectConstructor;
        default(): {};
    };
    beforeUpload: {
        type: FunctionConstructor;
    };
    beforeUploadChunk: {
        type: FunctionConstructor;
    };
    beforeRemove: {
        type: FunctionConstructor;
    };
    chunkUploadCompleted: {
        type: FunctionConstructor;
    };
    fileChange: {
        type: FunctionConstructor;
    };
    previewFile: {
        type: FunctionConstructor;
    };
    requestHandler: {
        type: FunctionConstructor;
        required: true;
    };
    respondHandler: {
        type: FunctionConstructor;
    };
    fileIconExtend: {
        type: ObjectConstructor;
    };
    timeRemainingFormatter: {
        type: FunctionConstructor;
    };
    maxSize: {
        type: NumberConstructor;
        default: null;
    };
    limit: {
        type: NumberConstructor;
        default: null;
    };
    accept: {
        type: StringConstructor;
        default: string;
    };
    multiple: {
        type: BooleanConstructor;
    };
    drag: {
        type: BooleanConstructor;
    };
    showUploadActionBar: {
        type: BooleanConstructor;
        default: boolean;
    };
    listType: {
        type: StringConstructor;
        default: string;
        validator: (value: unknown) => boolean;
    };
    hideUploaderWhenExceedLimit: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
    };
    showFileList: {
        type: BooleanConstructor;
        default: boolean;
    };
    autoUpload: {
        type: BooleanConstructor;
    };
    timeout: {
        type: NumberConstructor;
        default: number;
    };
    defaultFileList: {
        type: ArrayConstructor;
        default: () => never[];
        validator: (value: unknown) => boolean;
    };
    statusMap: {
        type: ObjectConstructor;
    };
    showUploadStats: {
        type: BooleanConstructor;
        default: boolean;
    };
    showUploadSpeed: {
        type: BooleanConstructor;
        default: boolean;
    };
    showRemoveButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    showCancelButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    showPauseButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    simpleFileItem: {
        type: BooleanConstructor;
    };
}>, {
    addFile: (fileData: any) => void;
    uploadFile: (fileId: any) => Promise<void>;
    cancelUpload: (fileId: any) => void;
    pauseUpload: (fileId: any) => void;
    removeFile: (fileId: any) => void;
    uploadAll: () => void;
    removeAll: () => void;
    cancelAll: () => void;
    pauseAll: () => void;
}, {}, {}, {}, import("vue").ComponentOptionsMixin, import("vue").ComponentOptionsMixin, {
    "file-added": (...args: any[]) => void;
    "file-upload-progress": (...args: any[]) => void;
    "file-upload-complete": (...args: any[]) => void;
    "file-upload-error": (...args: any[]) => void;
    "file-upload-cancelled": (...args: any[]) => void;
    "file-upload-paused": (...args: any[]) => void;
    "file-removed": (...args: any[]) => void;
    "file-error": (...args: any[]) => void;
}, string, import("vue").PublicProps, Readonly<import("vue").ExtractPropTypes<{
    maxConcurrentUploads: {
        type: NumberConstructor;
        default: number;
    };
    useChunkedUpload: {
        type: BooleanConstructor;
        default: boolean;
    };
    chunkSize: {
        type: NumberConstructor;
        default: number;
    };
    chunkSizeThreshold: {
        type: NumberConstructor;
        default: number;
    };
    batchFileConcurrentUploads: {
        type: NumberConstructor;
        default: number;
    };
    batchChunkConcurrentUploads: {
        type: NumberConstructor;
        default: number;
    };
    fileInputAttrs: {
        type: ObjectConstructor;
        default(): {};
    };
    beforeUpload: {
        type: FunctionConstructor;
    };
    beforeUploadChunk: {
        type: FunctionConstructor;
    };
    beforeRemove: {
        type: FunctionConstructor;
    };
    chunkUploadCompleted: {
        type: FunctionConstructor;
    };
    fileChange: {
        type: FunctionConstructor;
    };
    previewFile: {
        type: FunctionConstructor;
    };
    requestHandler: {
        type: FunctionConstructor;
        required: true;
    };
    respondHandler: {
        type: FunctionConstructor;
    };
    fileIconExtend: {
        type: ObjectConstructor;
    };
    timeRemainingFormatter: {
        type: FunctionConstructor;
    };
    maxSize: {
        type: NumberConstructor;
        default: null;
    };
    limit: {
        type: NumberConstructor;
        default: null;
    };
    accept: {
        type: StringConstructor;
        default: string;
    };
    multiple: {
        type: BooleanConstructor;
    };
    drag: {
        type: BooleanConstructor;
    };
    showUploadActionBar: {
        type: BooleanConstructor;
        default: boolean;
    };
    listType: {
        type: StringConstructor;
        default: string;
        validator: (value: unknown) => boolean;
    };
    hideUploaderWhenExceedLimit: {
        type: BooleanConstructor;
        default: boolean;
    };
    disabled: {
        type: BooleanConstructor;
    };
    showFileList: {
        type: BooleanConstructor;
        default: boolean;
    };
    autoUpload: {
        type: BooleanConstructor;
    };
    timeout: {
        type: NumberConstructor;
        default: number;
    };
    defaultFileList: {
        type: ArrayConstructor;
        default: () => never[];
        validator: (value: unknown) => boolean;
    };
    statusMap: {
        type: ObjectConstructor;
    };
    showUploadStats: {
        type: BooleanConstructor;
        default: boolean;
    };
    showUploadSpeed: {
        type: BooleanConstructor;
        default: boolean;
    };
    showRemoveButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    showCancelButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    showPauseButton: {
        type: BooleanConstructor;
        default: boolean;
    };
    simpleFileItem: {
        type: BooleanConstructor;
    };
}>> & Readonly<{
    "onFile-added"?: ((...args: any[]) => any) | undefined;
    "onFile-upload-progress"?: ((...args: any[]) => any) | undefined;
    "onFile-upload-complete"?: ((...args: any[]) => any) | undefined;
    "onFile-upload-error"?: ((...args: any[]) => any) | undefined;
    "onFile-upload-cancelled"?: ((...args: any[]) => any) | undefined;
    "onFile-upload-paused"?: ((...args: any[]) => any) | undefined;
    "onFile-removed"?: ((...args: any[]) => any) | undefined;
    "onFile-error"?: ((...args: any[]) => any) | undefined;
}>, {
    maxConcurrentUploads: number;
    useChunkedUpload: boolean;
    chunkSize: number;
    chunkSizeThreshold: number;
    batchFileConcurrentUploads: number;
    batchChunkConcurrentUploads: number;
    fileInputAttrs: Record<string, any>;
    maxSize: number;
    limit: number;
    accept: string;
    multiple: boolean;
    drag: boolean;
    showUploadActionBar: boolean;
    listType: string;
    hideUploaderWhenExceedLimit: boolean;
    disabled: boolean;
    showFileList: boolean;
    autoUpload: boolean;
    timeout: number;
    defaultFileList: unknown[];
    showUploadStats: boolean;
    showUploadSpeed: boolean;
    showRemoveButton: boolean;
    showCancelButton: boolean;
    showPauseButton: boolean;
    simpleFileItem: boolean;
}, {}, {}, {}, string, import("vue").ComponentProvideOptions, true, {}, any>;
type __VLS_Slots = {
    'upload-prepend'?: ((props: {
        files: any[];
    }) => any) | undefined;
} & {
    default?: ((props: {
        files: any[];
    }) => any) | undefined;
} & {
    'upload-append'?: ((props: {
        files: any[];
    }) => any) | undefined;
};
