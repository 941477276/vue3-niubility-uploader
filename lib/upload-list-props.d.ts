export declare const commonProps: {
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
};
export declare const uploaderListProps: {
    files: {
        type: ArrayConstructor;
        default: () => never[];
    };
    parentSlots: {
        type: ObjectConstructor;
    };
    getStatusText: {
        type: FunctionConstructor;
    };
    getFileIcon: {
        type: FunctionConstructor;
    };
    uploadFile: {
        type: FunctionConstructor;
    };
    pauseUpload: {
        type: FunctionConstructor;
    };
    cancelUpload: {
        type: FunctionConstructor;
    };
    removeFile: {
        type: FunctionConstructor;
    };
    getStatusClass: {
        type: FunctionConstructor;
    };
    formatFileSize: {
        type: FunctionConstructor;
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
};
