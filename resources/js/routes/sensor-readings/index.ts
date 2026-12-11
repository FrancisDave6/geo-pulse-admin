import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:25
 * @route '/sensor-readings/{sensorReading}/export'
 */
export const exportMethod = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/sensor-readings/{sensorReading}/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:25
 * @route '/sensor-readings/{sensorReading}/export'
 */
exportMethod.url = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensorReading: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensorReading: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensorReading: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensorReading: typeof args.sensorReading === 'object'
                ? args.sensorReading.id
                : args.sensorReading,
                }

    return exportMethod.definition.url
            .replace('{sensorReading}', parsedArgs.sensorReading.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:25
 * @route '/sensor-readings/{sensorReading}/export'
 */
exportMethod.get = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:25
 * @route '/sensor-readings/{sensorReading}/export'
 */
exportMethod.head = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:25
 * @route '/sensor-readings/{sensorReading}/export'
 */
    const exportMethodForm = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportMethod.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:25
 * @route '/sensor-readings/{sensorReading}/export'
 */
        exportMethodForm.get = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:25
 * @route '/sensor-readings/{sensorReading}/export'
 */
        exportMethodForm.head = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportMethod.form = exportMethodForm
/**
* @see \App\Http\Controllers\SensorReadingController::index
 * @see app/Http/Controllers/SensorReadingController.php:149
 * @route '/sensor-readings'
 */
export const index = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})

index.definition = {
    methods: ["get","head"],
    url: '/sensor-readings',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorReadingController::index
 * @see app/Http/Controllers/SensorReadingController.php:149
 * @route '/sensor-readings'
 */
index.url = (options?: RouteQueryOptions) => {
    return index.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::index
 * @see app/Http/Controllers/SensorReadingController.php:149
 * @route '/sensor-readings'
 */
index.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: index.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorReadingController::index
 * @see app/Http/Controllers/SensorReadingController.php:149
 * @route '/sensor-readings'
 */
index.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: index.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::index
 * @see app/Http/Controllers/SensorReadingController.php:149
 * @route '/sensor-readings'
 */
    const indexForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: index.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::index
 * @see app/Http/Controllers/SensorReadingController.php:149
 * @route '/sensor-readings'
 */
        indexForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: index.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorReadingController::index
 * @see app/Http/Controllers/SensorReadingController.php:149
 * @route '/sensor-readings'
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
* @see \App\Http\Controllers\SensorReadingController::create
 * @see app/Http/Controllers/SensorReadingController.php:169
 * @route '/sensor-readings/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/sensor-readings/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorReadingController::create
 * @see app/Http/Controllers/SensorReadingController.php:169
 * @route '/sensor-readings/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::create
 * @see app/Http/Controllers/SensorReadingController.php:169
 * @route '/sensor-readings/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorReadingController::create
 * @see app/Http/Controllers/SensorReadingController.php:169
 * @route '/sensor-readings/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::create
 * @see app/Http/Controllers/SensorReadingController.php:169
 * @route '/sensor-readings/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::create
 * @see app/Http/Controllers/SensorReadingController.php:169
 * @route '/sensor-readings/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorReadingController::create
 * @see app/Http/Controllers/SensorReadingController.php:169
 * @route '/sensor-readings/create'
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
* @see \App\Http\Controllers\SensorReadingController::store
 * @see app/Http/Controllers/SensorReadingController.php:181
 * @route '/sensor-readings'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/sensor-readings',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\SensorReadingController::store
 * @see app/Http/Controllers/SensorReadingController.php:181
 * @route '/sensor-readings'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::store
 * @see app/Http/Controllers/SensorReadingController.php:181
 * @route '/sensor-readings'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::store
 * @see app/Http/Controllers/SensorReadingController.php:181
 * @route '/sensor-readings'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::store
 * @see app/Http/Controllers/SensorReadingController.php:181
 * @route '/sensor-readings'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\SensorReadingController::show
 * @see app/Http/Controllers/SensorReadingController.php:191
 * @route '/sensor-readings/{sensorReading}'
 */
export const show = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})

show.definition = {
    methods: ["get","head"],
    url: '/sensor-readings/{sensorReading}',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorReadingController::show
 * @see app/Http/Controllers/SensorReadingController.php:191
 * @route '/sensor-readings/{sensorReading}'
 */
show.url = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensorReading: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensorReading: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensorReading: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensorReading: typeof args.sensorReading === 'object'
                ? args.sensorReading.id
                : args.sensorReading,
                }

    return show.definition.url
            .replace('{sensorReading}', parsedArgs.sensorReading.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::show
 * @see app/Http/Controllers/SensorReadingController.php:191
 * @route '/sensor-readings/{sensorReading}'
 */
show.get = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: show.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorReadingController::show
 * @see app/Http/Controllers/SensorReadingController.php:191
 * @route '/sensor-readings/{sensorReading}'
 */
show.head = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: show.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::show
 * @see app/Http/Controllers/SensorReadingController.php:191
 * @route '/sensor-readings/{sensorReading}'
 */
    const showForm = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: show.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::show
 * @see app/Http/Controllers/SensorReadingController.php:191
 * @route '/sensor-readings/{sensorReading}'
 */
        showForm.get = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: show.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorReadingController::show
 * @see app/Http/Controllers/SensorReadingController.php:191
 * @route '/sensor-readings/{sensorReading}'
 */
        showForm.head = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\SensorReadingController::destroy
 * @see app/Http/Controllers/SensorReadingController.php:212
 * @route '/sensor-readings/{sensorReading}'
 */
export const destroy = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

destroy.definition = {
    methods: ["delete"],
    url: '/sensor-readings/{sensorReading}',
} satisfies RouteDefinition<["delete"]>

/**
* @see \App\Http\Controllers\SensorReadingController::destroy
 * @see app/Http/Controllers/SensorReadingController.php:212
 * @route '/sensor-readings/{sensorReading}'
 */
destroy.url = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { sensorReading: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { sensorReading: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    sensorReading: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        sensorReading: typeof args.sensorReading === 'object'
                ? args.sensorReading.id
                : args.sensorReading,
                }

    return destroy.definition.url
            .replace('{sensorReading}', parsedArgs.sensorReading.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::destroy
 * @see app/Http/Controllers/SensorReadingController.php:212
 * @route '/sensor-readings/{sensorReading}'
 */
destroy.delete = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'delete'> => ({
    url: destroy.url(args, options),
    method: 'delete',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::destroy
 * @see app/Http/Controllers/SensorReadingController.php:212
 * @route '/sensor-readings/{sensorReading}'
 */
    const destroyForm = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: destroy.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'DELETE',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::destroy
 * @see app/Http/Controllers/SensorReadingController.php:212
 * @route '/sensor-readings/{sensorReading}'
 */
        destroyForm.delete = (args: { sensorReading: number | { id: number } } | [sensorReading: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: destroy.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'DELETE',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    destroy.form = destroyForm
const sensorReadings = {
    export: Object.assign(exportMethod, exportMethod),
index: Object.assign(index, index),
create: Object.assign(create, create),
store: Object.assign(store, store),
show: Object.assign(show, show),
destroy: Object.assign(destroy, destroy),
}

export default sensorReadings