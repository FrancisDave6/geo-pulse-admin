import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import components from './components'
import calibrations from './calibrations'
import verifications from './verifications'
import maintenance from './maintenance'
import readings from './readings'
/**
* @see \App\Http\Controllers\SensorDeviceController::lifecycle
 * @see app/Http/Controllers/SensorDeviceController.php:255
 * @route '/sensors/{sensor}/lifecycle'
 */
export const lifecycle = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: lifecycle.url(args, options),
    method: 'patch',
})

lifecycle.definition = {
    methods: ["patch"],
    url: '/sensors/{sensor}/lifecycle',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::lifecycle
 * @see app/Http/Controllers/SensorDeviceController.php:255
 * @route '/sensors/{sensor}/lifecycle'
 */
lifecycle.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return lifecycle.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::lifecycle
 * @see app/Http/Controllers/SensorDeviceController.php:255
 * @route '/sensors/{sensor}/lifecycle'
 */
lifecycle.patch = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: lifecycle.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::lifecycle
 * @see app/Http/Controllers/SensorDeviceController.php:255
 * @route '/sensors/{sensor}/lifecycle'
 */
    const lifecycleForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: lifecycle.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::lifecycle
 * @see app/Http/Controllers/SensorDeviceController.php:255
 * @route '/sensors/{sensor}/lifecycle'
 */
        lifecycleForm.patch = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: lifecycle.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    lifecycle.form = lifecycleForm
/**
* @see \App\Http\Controllers\SensorDeviceController::index
 * @see app/Http/Controllers/SensorDeviceController.php:27
 * @route '/sensors'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/sensors',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::index
 * @see app/Http/Controllers/SensorDeviceController.php:27
 * @route '/sensors'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::index
 * @see app/Http/Controllers/SensorDeviceController.php:27
 * @route '/sensors'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorDeviceController::index
 * @see app/Http/Controllers/SensorDeviceController.php:27
 * @route '/sensors'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::index
 * @see app/Http/Controllers/SensorDeviceController.php:27
 * @route '/sensors'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::index
 * @see app/Http/Controllers/SensorDeviceController.php:27
 * @route '/sensors'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorDeviceController::index
 * @see app/Http/Controllers/SensorDeviceController.php:27
 * @route '/sensors'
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
* @see \App\Http\Controllers\SensorDeviceController::create
 * @see app/Http/Controllers/SensorDeviceController.php:103
 * @route '/sensors/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/sensors/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::create
 * @see app/Http/Controllers/SensorDeviceController.php:103
 * @route '/sensors/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::create
 * @see app/Http/Controllers/SensorDeviceController.php:103
 * @route '/sensors/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorDeviceController::create
 * @see app/Http/Controllers/SensorDeviceController.php:103
 * @route '/sensors/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::create
 * @see app/Http/Controllers/SensorDeviceController.php:103
 * @route '/sensors/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::create
 * @see app/Http/Controllers/SensorDeviceController.php:103
 * @route '/sensors/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorDeviceController::create
 * @see app/Http/Controllers/SensorDeviceController.php:103
 * @route '/sensors/create'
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
* @see \App\Http\Controllers\SensorDeviceController::store
 * @see app/Http/Controllers/SensorDeviceController.php:117
 * @route '/sensors'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/sensors',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::store
 * @see app/Http/Controllers/SensorDeviceController.php:117
 * @route '/sensors'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::store
 * @see app/Http/Controllers/SensorDeviceController.php:117
 * @route '/sensors'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::store
 * @see app/Http/Controllers/SensorDeviceController.php:117
 * @route '/sensors'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::store
 * @see app/Http/Controllers/SensorDeviceController.php:117
 * @route '/sensors'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\SensorDeviceController::show
 * @see app/Http/Controllers/SensorDeviceController.php:150
 * @route '/sensors/{sensor}'
 */
export const show = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/sensors/{sensor}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::show
 * @see app/Http/Controllers/SensorDeviceController.php:150
 * @route '/sensors/{sensor}'
 */
show.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return show.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::show
 * @see app/Http/Controllers/SensorDeviceController.php:150
 * @route '/sensors/{sensor}'
 */
show.get = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorDeviceController::show
 * @see app/Http/Controllers/SensorDeviceController.php:150
 * @route '/sensors/{sensor}'
 */
show.head = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::show
 * @see app/Http/Controllers/SensorDeviceController.php:150
 * @route '/sensors/{sensor}'
 */
    const showForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::show
 * @see app/Http/Controllers/SensorDeviceController.php:150
 * @route '/sensors/{sensor}'
 */
        showForm.get = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorDeviceController::show
 * @see app/Http/Controllers/SensorDeviceController.php:150
 * @route '/sensors/{sensor}'
 */
        showForm.head = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\SensorDeviceController::edit
 * @see app/Http/Controllers/SensorDeviceController.php:195
 * @route '/sensors/{sensor}/edit'
 */
export const edit = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/sensors/{sensor}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::edit
 * @see app/Http/Controllers/SensorDeviceController.php:195
 * @route '/sensors/{sensor}/edit'
 */
edit.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return edit.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::edit
 * @see app/Http/Controllers/SensorDeviceController.php:195
 * @route '/sensors/{sensor}/edit'
 */
edit.get = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorDeviceController::edit
 * @see app/Http/Controllers/SensorDeviceController.php:195
 * @route '/sensors/{sensor}/edit'
 */
edit.head = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::edit
 * @see app/Http/Controllers/SensorDeviceController.php:195
 * @route '/sensors/{sensor}/edit'
 */
    const editForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::edit
 * @see app/Http/Controllers/SensorDeviceController.php:195
 * @route '/sensors/{sensor}/edit'
 */
        editForm.get = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorDeviceController::edit
 * @see app/Http/Controllers/SensorDeviceController.php:195
 * @route '/sensors/{sensor}/edit'
 */
        editForm.head = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\SensorDeviceController::update
 * @see app/Http/Controllers/SensorDeviceController.php:212
 * @route '/sensors/{sensor}'
 */
export const update = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put","patch"],
    url: '/sensors/{sensor}',
} satisfies RouteDefinition<["put","patch"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::update
 * @see app/Http/Controllers/SensorDeviceController.php:212
 * @route '/sensors/{sensor}'
 */
update.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return update.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::update
 * @see app/Http/Controllers/SensorDeviceController.php:212
 * @route '/sensors/{sensor}'
 */
update.put = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})
/**
* @see \App\Http\Controllers\SensorDeviceController::update
 * @see app/Http/Controllers/SensorDeviceController.php:212
 * @route '/sensors/{sensor}'
 */
update.patch = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::update
 * @see app/Http/Controllers/SensorDeviceController.php:212
 * @route '/sensors/{sensor}'
 */
    const updateForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::update
 * @see app/Http/Controllers/SensorDeviceController.php:212
 * @route '/sensors/{sensor}'
 */
        updateForm.put = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
            /**
* @see \App\Http\Controllers\SensorDeviceController::update
 * @see app/Http/Controllers/SensorDeviceController.php:212
 * @route '/sensors/{sensor}'
 */
        updateForm.patch = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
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
* @see \App\Http\Controllers\SensorDeviceController::destroy
 * @see app/Http/Controllers/SensorDeviceController.php:238
 * @route '/sensors/{sensor}'
 */
export const destroy = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/sensors/{sensor}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\SensorDeviceController::destroy
 * @see app/Http/Controllers/SensorDeviceController.php:238
 * @route '/sensors/{sensor}'
 */
destroy.url = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensor: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensor: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensor: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensor: typeof args.sensor === 'object'
                ? args.sensor.id
                : args.sensor,
                }

    return destroy.definition.url
            .replace('{sensor}', parsedArgs.sensor.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorDeviceController::destroy
 * @see app/Http/Controllers/SensorDeviceController.php:238
 * @route '/sensors/{sensor}'
 */
destroy.delete = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\SensorDeviceController::destroy
 * @see app/Http/Controllers/SensorDeviceController.php:238
 * @route '/sensors/{sensor}'
 */
    const destroyForm = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorDeviceController::destroy
 * @see app/Http/Controllers/SensorDeviceController.php:238
 * @route '/sensors/{sensor}'
 */
        destroyForm.delete = (args: { sensor: number | { id: number } } | [sensor: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const sensors = {
    lifecycle: Object.assign(lifecycle, lifecycle),
components: Object.assign(components, components),
calibrations: Object.assign(calibrations, calibrations),
verifications: Object.assign(verifications, verifications),
maintenance: Object.assign(maintenance, maintenance),
index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
destroy: Object.assign(destroy, destroy),
readings: Object.assign(readings, readings),
}

export default sensors