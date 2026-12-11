import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\ZoneCropStatusController::update
 * @see app/Http/Controllers/ZoneCropStatusController.php:14
 * @route '/zones/{zone}/crop-status'
 */
export const update = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

update.definition = {
    methods: ["patch"],
    url: '/zones/{zone}/crop-status',
} satisfies RouteDefinition<["patch"]>

/**
* @see \App\Http\Controllers\ZoneCropStatusController::update
 * @see app/Http/Controllers/ZoneCropStatusController.php:14
 * @route '/zones/{zone}/crop-status'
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
* @see \App\Http\Controllers\ZoneCropStatusController::update
 * @see app/Http/Controllers/ZoneCropStatusController.php:14
 * @route '/zones/{zone}/crop-status'
 */
update.patch = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'patch'> => ({
    url: update.url(args, options),
    method: 'patch',
})

    /**
* @see \App\Http\Controllers\ZoneCropStatusController::update
 * @see app/Http/Controllers/ZoneCropStatusController.php:14
 * @route '/zones/{zone}/crop-status'
 */
    const updateForm = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
        action: update.url(args, {
                    [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                        _method: 'PATCH',
                        ...(options?.query ?? options?.mergeQuery ?? {}),
                    }
                }),
        method: 'post',
    })

            /**
* @see \App\Http\Controllers\ZoneCropStatusController::update
 * @see app/Http/Controllers/ZoneCropStatusController.php:14
 * @route '/zones/{zone}/crop-status'
 */
        updateForm.patch = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'post'> => ({
            action: update.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'PATCH',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'post',
        })
    
    update.form = updateForm
const cropStatus = {
    update: Object.assign(update, update),
}

export default cropStatus