import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../wayfinder'
import cropStatus from './crop-status'
import readings from './readings'
/**
* @see \App\Http\Controllers\ZoneController::create
 * @see app/Http/Controllers/ZoneController.php:16
 * @route '/zones/create'
 */
export const create = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})

create.definition = {
    methods: ["get","head"],
    url: '/zones/create',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZoneController::create
 * @see app/Http/Controllers/ZoneController.php:16
 * @route '/zones/create'
 */
create.url = (options?: RouteQueryOptions) => {
    return create.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZoneController::create
 * @see app/Http/Controllers/ZoneController.php:16
 * @route '/zones/create'
 */
create.get = (options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: create.url(options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ZoneController::create
 * @see app/Http/Controllers/ZoneController.php:16
 * @route '/zones/create'
 */
create.head = (options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: create.url(options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ZoneController::create
 * @see app/Http/Controllers/ZoneController.php:16
 * @route '/zones/create'
 */
    const createForm = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: create.url(options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ZoneController::create
 * @see app/Http/Controllers/ZoneController.php:16
 * @route '/zones/create'
 */
        createForm.get = (options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: create.url(options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ZoneController::create
 * @see app/Http/Controllers/ZoneController.php:16
 * @route '/zones/create'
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
* @see \App\Http\Controllers\ZoneController::store
 * @see app/Http/Controllers/ZoneController.php:52
 * @route '/zones'
 */
export const store = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

store.definition = {
    methods: ["post"],
    url: '/zones',
} satisfies RouteDefinition<["post"]>

/**
* @see \App\Http\Controllers\ZoneController::store
 * @see app/Http/Controllers/ZoneController.php:52
 * @route '/zones'
 */
store.url = (options?: RouteQueryOptions) => {
    return store.definition.url + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZoneController::store
 * @see app/Http/Controllers/ZoneController.php:52
 * @route '/zones'
 */
store.post = (options?: RouteQueryOptions): RouteDefinition<'post'> => ({
    url: store.url(options),
    method: 'post',
})

    /**
* @see \App\Http\Controllers\ZoneController::store
 * @see app/Http/Controllers/ZoneController.php:52
 * @route '/zones'
 */
    const storeForm = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: store.url(options),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ZoneController::store
 * @see app/Http/Controllers/ZoneController.php:52
 * @route '/zones'
 */
        storeForm.post = (options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: store.url(options),
            method: 'post',
        })
    
    store.form = storeForm
/**
* @see \App\Http\Controllers\ZoneController::edit
 * @see app/Http/Controllers/ZoneController.php:25
 * @route '/zones/{zone}/edit'
 */
export const edit = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})

edit.definition = {
    methods: ["get","head"],
    url: '/zones/{zone}/edit',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\ZoneController::edit
 * @see app/Http/Controllers/ZoneController.php:25
 * @route '/zones/{zone}/edit'
 */
edit.url = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zone: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { zone: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    zone: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        zone: typeof args.zone === 'object'
                ? args.zone.id
                : args.zone,
                }

    return edit.definition.url
            .replace('{zone}', parsedArgs.zone.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZoneController::edit
 * @see app/Http/Controllers/ZoneController.php:25
 * @route '/zones/{zone}/edit'
 */
edit.get = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: edit.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\ZoneController::edit
 * @see app/Http/Controllers/ZoneController.php:25
 * @route '/zones/{zone}/edit'
 */
edit.head = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: edit.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\ZoneController::edit
 * @see app/Http/Controllers/ZoneController.php:25
 * @route '/zones/{zone}/edit'
 */
    const editForm = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: edit.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\ZoneController::edit
 * @see app/Http/Controllers/ZoneController.php:25
 * @route '/zones/{zone}/edit'
 */
        editForm.get = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: edit.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\ZoneController::edit
 * @see app/Http/Controllers/ZoneController.php:25
 * @route '/zones/{zone}/edit'
 */
        editForm.head = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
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
* @see \App\Http\Controllers\ZoneController::update
 * @see app/Http/Controllers/ZoneController.php:43
 * @route '/zones/{zone}'
 */
export const update = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

update.definition = {
    methods: ["put"],
    url: '/zones/{zone}',
} satisfies RouteDefinition<["put"]>

/**
* @see \App\Http\Controllers\ZoneController::update
 * @see app/Http/Controllers/ZoneController.php:43
 * @route '/zones/{zone}'
 */
update.url = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
    if (typeof args === 'string' || typeof args === 'number') {
        args = { zone: args }
    }

            if (typeof args === 'object' && !Array.isArray(args) && 'id' in args) {
            args = { zone: args.id }
        }
    
    if (Array.isArray(args)) {
        args = {
                    zone: args[0],
                }
    }

    args = applyUrlDefaults(args)

    const parsedArgs = {
                        zone: typeof args.zone === 'object'
                ? args.zone.id
                : args.zone,
                }

    return update.definition.url
            .replace('{zone}', parsedArgs.zone.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\ZoneController::update
 * @see app/Http/Controllers/ZoneController.php:43
 * @route '/zones/{zone}'
 */
update.put = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'put'> => ({
    url: update.url(args, options),
    method: 'put',
})

    /**
* @see \App\Http\Controllers\ZoneController::update
 * @see app/Http/Controllers/ZoneController.php:43
 * @route '/zones/{zone}'
 */
    const updateForm = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PUT',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ZoneController::update
 * @see app/Http/Controllers/ZoneController.php:43
 * @route '/zones/{zone}'
 */
        updateForm.put = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PUT',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const zones = {
    cropStatus: Object.assign(cropStatus, cropStatus),
create: Object.assign(create, create),
store: Object.assign(store, store),
edit: Object.assign(edit, edit),
update: Object.assign(update, update),
readings: Object.assign(readings, readings),
}

export default zones