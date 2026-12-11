import { queryParams, type RouteQueryOptions, type RouteDefinition, type RouteFormDefinition, applyUrlDefaults } from './../../../wayfinder'
/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:115
 * @route '/zones/{zone}/readings/export'
 */
export const exportMethod = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})

exportMethod.definition = {
    methods: ["get","head"],
    url: '/zones/{zone}/readings/export',
} satisfies RouteDefinition<["get","head"]>

/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:115
 * @route '/zones/{zone}/readings/export'
 */
exportMethod.url = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions) => {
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

    return exportMethod.definition.url
            .replace('{zone}', parsedArgs.zone.toString())
            .replace(/\/+$/, '') + queryParams(options)
}

/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:115
 * @route '/zones/{zone}/readings/export'
 */
exportMethod.get = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'get'> => ({
    url: exportMethod.url(args, options),
    method: 'get',
})
/**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:115
 * @route '/zones/{zone}/readings/export'
 */
exportMethod.head = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteDefinition<'head'> => ({
    url: exportMethod.url(args, options),
    method: 'head',
})

    /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:115
 * @route '/zones/{zone}/readings/export'
 */
    const exportMethodForm = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
        action: exportMethod.url(args, options),
        method: 'get',
    })

            /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:115
 * @route '/zones/{zone}/readings/export'
 */
        exportMethodForm.get = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(args, options),
            method: 'get',
        })
            /**
* @see \App\Http\Controllers\SensorReadingController::exportMethod
 * @see app/Http/Controllers/SensorReadingController.php:115
 * @route '/zones/{zone}/readings/export'
 */
        exportMethodForm.head = (args: { zone: number | { id: number } } | [zone: number | { id: number } ] | number | { id: number }, options?: RouteQueryOptions): RouteFormDefinition<'get'> => ({
            action: exportMethod.url(args, {
                        [options?.mergeQuery ? 'mergeQuery' : 'query']: {
                            _method: 'HEAD',
                            ...(options?.query ?? options?.mergeQuery ?? {}),
                        }
                    }),
            method: 'get',
        })
    
    exportMethod.form = exportMethodForm
const readings = {
    export: Object.assign(exportMethod, exportMethod),
}

export default readings