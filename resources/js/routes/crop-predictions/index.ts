import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\CropPredictionController::index
 * @see app/Http/Controllers/CropPredictionController.php:23
 * @route '/crop-predictions'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/crop-predictions',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CropPredictionController::index
 * @see app/Http/Controllers/CropPredictionController.php:23
 * @route '/crop-predictions'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CropPredictionController::index
 * @see app/Http/Controllers/CropPredictionController.php:23
 * @route '/crop-predictions'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CropPredictionController::index
 * @see app/Http/Controllers/CropPredictionController.php:23
 * @route '/crop-predictions'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CropPredictionController::index
 * @see app/Http/Controllers/CropPredictionController.php:23
 * @route '/crop-predictions'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CropPredictionController::index
 * @see app/Http/Controllers/CropPredictionController.php:23
 * @route '/crop-predictions'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CropPredictionController::index
 * @see app/Http/Controllers/CropPredictionController.php:23
 * @route '/crop-predictions'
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
* @see \App\Http\Controllers\CropPredictionController::create
 * @see app/Http/Controllers/CropPredictionController.php:99
 * @route '/crop-predictions/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/crop-predictions/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CropPredictionController::create
 * @see app/Http/Controllers/CropPredictionController.php:99
 * @route '/crop-predictions/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CropPredictionController::create
 * @see app/Http/Controllers/CropPredictionController.php:99
 * @route '/crop-predictions/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CropPredictionController::create
 * @see app/Http/Controllers/CropPredictionController.php:99
 * @route '/crop-predictions/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CropPredictionController::create
 * @see app/Http/Controllers/CropPredictionController.php:99
 * @route '/crop-predictions/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CropPredictionController::create
 * @see app/Http/Controllers/CropPredictionController.php:99
 * @route '/crop-predictions/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CropPredictionController::create
 * @see app/Http/Controllers/CropPredictionController.php:99
 * @route '/crop-predictions/create'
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
* @see \App\Http\Controllers\CropPredictionController::store
 * @see app/Http/Controllers/CropPredictionController.php:109
 * @route '/crop-predictions'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/crop-predictions',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\CropPredictionController::store
 * @see app/Http/Controllers/CropPredictionController.php:109
 * @route '/crop-predictions'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\CropPredictionController::store
 * @see app/Http/Controllers/CropPredictionController.php:109
 * @route '/crop-predictions'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\CropPredictionController::store
 * @see app/Http/Controllers/CropPredictionController.php:109
 * @route '/crop-predictions'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CropPredictionController::store
 * @see app/Http/Controllers/CropPredictionController.php:109
 * @route '/crop-predictions'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\CropPredictionController::show
 * @see app/Http/Controllers/CropPredictionController.php:120
 * @route '/crop-predictions/{cropPrediction}'
 */
export const show = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/crop-predictions/{cropPrediction}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CropPredictionController::show
 * @see app/Http/Controllers/CropPredictionController.php:120
 * @route '/crop-predictions/{cropPrediction}'
 */
show.url = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cropPrediction: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cropPrediction: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cropPrediction: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cropPrediction: typeof args.cropPrediction === 'object'
                ? args.cropPrediction.id
                : args.cropPrediction,
                }

    return show.definition.url
            .replace('{cropPrediction}', parsedArgs.cropPrediction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CropPredictionController::show
 * @see app/Http/Controllers/CropPredictionController.php:120
 * @route '/crop-predictions/{cropPrediction}'
 */
show.get = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CropPredictionController::show
 * @see app/Http/Controllers/CropPredictionController.php:120
 * @route '/crop-predictions/{cropPrediction}'
 */
show.head = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CropPredictionController::show
 * @see app/Http/Controllers/CropPredictionController.php:120
 * @route '/crop-predictions/{cropPrediction}'
 */
    const showForm = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CropPredictionController::show
 * @see app/Http/Controllers/CropPredictionController.php:120
 * @route '/crop-predictions/{cropPrediction}'
 */
        showForm.get = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CropPredictionController::show
 * @see app/Http/Controllers/CropPredictionController.php:120
 * @route '/crop-predictions/{cropPrediction}'
 */
        showForm.head = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\CropPredictionController::edit
 * @see app/Http/Controllers/CropPredictionController.php:132
 * @route '/crop-predictions/{cropPrediction}/edit'
 */
export const edit = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/crop-predictions/{cropPrediction}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\CropPredictionController::edit
 * @see app/Http/Controllers/CropPredictionController.php:132
 * @route '/crop-predictions/{cropPrediction}/edit'
 */
edit.url = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cropPrediction: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cropPrediction: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cropPrediction: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cropPrediction: typeof args.cropPrediction === 'object'
                ? args.cropPrediction.id
                : args.cropPrediction,
                }

    return edit.definition.url
            .replace('{cropPrediction}', parsedArgs.cropPrediction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CropPredictionController::edit
 * @see app/Http/Controllers/CropPredictionController.php:132
 * @route '/crop-predictions/{cropPrediction}/edit'
 */
edit.get = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\CropPredictionController::edit
 * @see app/Http/Controllers/CropPredictionController.php:132
 * @route '/crop-predictions/{cropPrediction}/edit'
 */
edit.head = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\CropPredictionController::edit
 * @see app/Http/Controllers/CropPredictionController.php:132
 * @route '/crop-predictions/{cropPrediction}/edit'
 */
    const editForm = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\CropPredictionController::edit
 * @see app/Http/Controllers/CropPredictionController.php:132
 * @route '/crop-predictions/{cropPrediction}/edit'
 */
        editForm.get = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\CropPredictionController::edit
 * @see app/Http/Controllers/CropPredictionController.php:132
 * @route '/crop-predictions/{cropPrediction}/edit'
 */
        editForm.head = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\CropPredictionController::update
 * @see app/Http/Controllers/CropPredictionController.php:144
 * @route '/crop-predictions/{cropPrediction}'
 */
export const update = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/crop-predictions/{cropPrediction}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\CropPredictionController::update
 * @see app/Http/Controllers/CropPredictionController.php:144
 * @route '/crop-predictions/{cropPrediction}'
 */
update.url = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cropPrediction: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cropPrediction: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cropPrediction: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cropPrediction: typeof args.cropPrediction === 'object'
                ? args.cropPrediction.id
                : args.cropPrediction,
                }

    return update.definition.url
            .replace('{cropPrediction}', parsedArgs.cropPrediction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CropPredictionController::update
 * @see app/Http/Controllers/CropPredictionController.php:144
 * @route '/crop-predictions/{cropPrediction}'
 */
update.put = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\CropPredictionController::update
 * @see app/Http/Controllers/CropPredictionController.php:144
 * @route '/crop-predictions/{cropPrediction}'
 */
update.patch = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\CropPredictionController::update
 * @see app/Http/Controllers/CropPredictionController.php:144
 * @route '/crop-predictions/{cropPrediction}'
 */
    const updateForm = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CropPredictionController::update
 * @see app/Http/Controllers/CropPredictionController.php:144
 * @route '/crop-predictions/{cropPrediction}'
 */
        updateForm.put = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\CropPredictionController::update
 * @see app/Http/Controllers/CropPredictionController.php:144
 * @route '/crop-predictions/{cropPrediction}'
 */
        updateForm.patch = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\CropPredictionController::destroy
 * @see app/Http/Controllers/CropPredictionController.php:155
 * @route '/crop-predictions/{cropPrediction}'
 */
export const destroy = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/crop-predictions/{cropPrediction}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\CropPredictionController::destroy
 * @see app/Http/Controllers/CropPredictionController.php:155
 * @route '/crop-predictions/{cropPrediction}'
 */
destroy.url = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { cropPrediction: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { cropPrediction: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    cropPrediction: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        cropPrediction: typeof args.cropPrediction === 'object'
                ? args.cropPrediction.id
                : args.cropPrediction,
                }

    return destroy.definition.url
            .replace('{cropPrediction}', parsedArgs.cropPrediction.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\CropPredictionController::destroy
 * @see app/Http/Controllers/CropPredictionController.php:155
 * @route '/crop-predictions/{cropPrediction}'
 */
destroy.delete = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\CropPredictionController::destroy
 * @see app/Http/Controllers/CropPredictionController.php:155
 * @route '/crop-predictions/{cropPrediction}'
 */
    const destroyForm = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\CropPredictionController::destroy
 * @see app/Http/Controllers/CropPredictionController.php:155
 * @route '/crop-predictions/{cropPrediction}'
 */
        destroyForm.delete = (args: { cropPrediction: string | number | { id: string | number } } | [cropPrediction: string | number | { id: string | number } ] | string | number | { id: string | number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const cropPredictions = {
    index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
}

export default cropPredictions