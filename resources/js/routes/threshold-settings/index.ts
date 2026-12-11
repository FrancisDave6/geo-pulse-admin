import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\ThresholdSettingController::index
 * @see app/Http/Controllers/ThresholdSettingController.php:24
 * @route '/threshold-settings'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/threshold-settings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ThresholdSettingController::index
 * @see app/Http/Controllers/ThresholdSettingController.php:24
 * @route '/threshold-settings'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThresholdSettingController::index
 * @see app/Http/Controllers/ThresholdSettingController.php:24
 * @route '/threshold-settings'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ThresholdSettingController::index
 * @see app/Http/Controllers/ThresholdSettingController.php:24
 * @route '/threshold-settings'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ThresholdSettingController::index
 * @see app/Http/Controllers/ThresholdSettingController.php:24
 * @route '/threshold-settings'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ThresholdSettingController::index
 * @see app/Http/Controllers/ThresholdSettingController.php:24
 * @route '/threshold-settings'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ThresholdSettingController::index
 * @see app/Http/Controllers/ThresholdSettingController.php:24
 * @route '/threshold-settings'
 */
        indexForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    index.form = indexForm
/**
* @see \App\Http\Controllers\ThresholdSettingController::create
 * @see app/Http/Controllers/ThresholdSettingController.php:69
 * @route '/threshold-settings/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/threshold-settings/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ThresholdSettingController::create
 * @see app/Http/Controllers/ThresholdSettingController.php:69
 * @route '/threshold-settings/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThresholdSettingController::create
 * @see app/Http/Controllers/ThresholdSettingController.php:69
 * @route '/threshold-settings/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ThresholdSettingController::create
 * @see app/Http/Controllers/ThresholdSettingController.php:69
 * @route '/threshold-settings/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ThresholdSettingController::create
 * @see app/Http/Controllers/ThresholdSettingController.php:69
 * @route '/threshold-settings/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ThresholdSettingController::create
 * @see app/Http/Controllers/ThresholdSettingController.php:69
 * @route '/threshold-settings/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ThresholdSettingController::create
 * @see app/Http/Controllers/ThresholdSettingController.php:69
 * @route '/threshold-settings/create'
 */
        createForm.head = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url({
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    create.form = createForm
/**
* @see \App\Http\Controllers\ThresholdSettingController::store
 * @see app/Http/Controllers/ThresholdSettingController.php:79
 * @route '/threshold-settings'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/threshold-settings',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ThresholdSettingController::store
 * @see app/Http/Controllers/ThresholdSettingController.php:79
 * @route '/threshold-settings'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThresholdSettingController::store
 * @see app/Http/Controllers/ThresholdSettingController.php:79
 * @route '/threshold-settings'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ThresholdSettingController::store
 * @see app/Http/Controllers/ThresholdSettingController.php:79
 * @route '/threshold-settings'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ThresholdSettingController::store
 * @see app/Http/Controllers/ThresholdSettingController.php:79
 * @route '/threshold-settings'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\ThresholdSettingController::show
 * @see app/Http/Controllers/ThresholdSettingController.php:89
 * @route '/threshold-settings/{thresholdSetting}'
 */
export const show = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/threshold-settings/{thresholdSetting}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ThresholdSettingController::show
 * @see app/Http/Controllers/ThresholdSettingController.php:89
 * @route '/threshold-settings/{thresholdSetting}'
 */
show.url = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { thresholdSetting: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { thresholdSetting: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    thresholdSetting: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        thresholdSetting: typeof args.thresholdSetting === 'object'
                ? args.thresholdSetting.id
                : args.thresholdSetting,
                }

    return show.definition.url
            .replace('{thresholdSetting}', parsedArgs.thresholdSetting.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThresholdSettingController::show
 * @see app/Http/Controllers/ThresholdSettingController.php:89
 * @route '/threshold-settings/{thresholdSetting}'
 */
show.get = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ThresholdSettingController::show
 * @see app/Http/Controllers/ThresholdSettingController.php:89
 * @route '/threshold-settings/{thresholdSetting}'
 */
show.head = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ThresholdSettingController::show
 * @see app/Http/Controllers/ThresholdSettingController.php:89
 * @route '/threshold-settings/{thresholdSetting}'
 */
    const showForm = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ThresholdSettingController::show
 * @see app/Http/Controllers/ThresholdSettingController.php:89
 * @route '/threshold-settings/{thresholdSetting}'
 */
        showForm.get = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ThresholdSettingController::show
 * @see app/Http/Controllers/ThresholdSettingController.php:89
 * @route '/threshold-settings/{thresholdSetting}'
 */
        showForm.head = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    show.form = showForm
/**
* @see \App\Http\Controllers\ThresholdSettingController::edit
 * @see app/Http/Controllers/ThresholdSettingController.php:106
 * @route '/threshold-settings/{thresholdSetting}/edit'
 */
export const edit = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/threshold-settings/{thresholdSetting}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ThresholdSettingController::edit
 * @see app/Http/Controllers/ThresholdSettingController.php:106
 * @route '/threshold-settings/{thresholdSetting}/edit'
 */
edit.url = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { thresholdSetting: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { thresholdSetting: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    thresholdSetting: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        thresholdSetting: typeof args.thresholdSetting === 'object'
                ? args.thresholdSetting.id
                : args.thresholdSetting,
                }

    return edit.definition.url
            .replace('{thresholdSetting}', parsedArgs.thresholdSetting.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThresholdSettingController::edit
 * @see app/Http/Controllers/ThresholdSettingController.php:106
 * @route '/threshold-settings/{thresholdSetting}/edit'
 */
edit.get = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ThresholdSettingController::edit
 * @see app/Http/Controllers/ThresholdSettingController.php:106
 * @route '/threshold-settings/{thresholdSetting}/edit'
 */
edit.head = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ThresholdSettingController::edit
 * @see app/Http/Controllers/ThresholdSettingController.php:106
 * @route '/threshold-settings/{thresholdSetting}/edit'
 */
    const editForm = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ThresholdSettingController::edit
 * @see app/Http/Controllers/ThresholdSettingController.php:106
 * @route '/threshold-settings/{thresholdSetting}/edit'
 */
        editForm.get = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ThresholdSettingController::edit
 * @see app/Http/Controllers/ThresholdSettingController.php:106
 * @route '/threshold-settings/{thresholdSetting}/edit'
 */
        editForm.head = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    edit.form = editForm
/**
* @see \App\Http\Controllers\ThresholdSettingController::update
 * @see app/Http/Controllers/ThresholdSettingController.php:123
 * @route '/threshold-settings/{thresholdSetting}'
 */
export const update = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/threshold-settings/{thresholdSetting}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\ThresholdSettingController::update
 * @see app/Http/Controllers/ThresholdSettingController.php:123
 * @route '/threshold-settings/{thresholdSetting}'
 */
update.url = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { thresholdSetting: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { thresholdSetting: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    thresholdSetting: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        thresholdSetting: typeof args.thresholdSetting === 'object'
                ? args.thresholdSetting.id
                : args.thresholdSetting,
                }

    return update.definition.url
            .replace('{thresholdSetting}', parsedArgs.thresholdSetting.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThresholdSettingController::update
 * @see app/Http/Controllers/ThresholdSettingController.php:123
 * @route '/threshold-settings/{thresholdSetting}'
 */
update.put = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\ThresholdSettingController::update
 * @see app/Http/Controllers/ThresholdSettingController.php:123
 * @route '/threshold-settings/{thresholdSetting}'
 */
update.patch = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\ThresholdSettingController::update
 * @see app/Http/Controllers/ThresholdSettingController.php:123
 * @route '/threshold-settings/{thresholdSetting}'
 */
    const updateForm = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ThresholdSettingController::update
 * @see app/Http/Controllers/ThresholdSettingController.php:123
 * @route '/threshold-settings/{thresholdSetting}'
 */
        updateForm.put = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\ThresholdSettingController::update
 * @see app/Http/Controllers/ThresholdSettingController.php:123
 * @route '/threshold-settings/{thresholdSetting}'
 */
        updateForm.patch = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
/**
* @see \App\Http\Controllers\ThresholdSettingController::destroy
 * @see app/Http/Controllers/ThresholdSettingController.php:133
 * @route '/threshold-settings/{thresholdSetting}'
 */
export const destroy = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/threshold-settings/{thresholdSetting}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\ThresholdSettingController::destroy
 * @see app/Http/Controllers/ThresholdSettingController.php:133
 * @route '/threshold-settings/{thresholdSetting}'
 */
destroy.url = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { thresholdSetting: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { thresholdSetting: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    thresholdSetting: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        thresholdSetting: typeof args.thresholdSetting === 'object'
                ? args.thresholdSetting.id
                : args.thresholdSetting,
                }

    return destroy.definition.url
            .replace('{thresholdSetting}', parsedArgs.thresholdSetting.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ThresholdSettingController::destroy
 * @see app/Http/Controllers/ThresholdSettingController.php:133
 * @route '/threshold-settings/{thresholdSetting}'
 */
destroy.delete = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\ThresholdSettingController::destroy
 * @see app/Http/Controllers/ThresholdSettingController.php:133
 * @route '/threshold-settings/{thresholdSetting}'
 */
    const destroyForm = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ThresholdSettingController::destroy
 * @see app/Http/Controllers/ThresholdSettingController.php:133
 * @route '/threshold-settings/{thresholdSetting}'
 */
        destroyForm.delete = (args: { thresholdSetting: string | number | { id: string | number } } | [thresholdSetting: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const thresholdSettings = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default thresholdSettings